import { useState, useCallback } from 'react';
import { uploadPdf } from '../api/api';
import { useNavigate } from 'react-router-dom';

export function useUpload() {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');
  const [uploadData, setUploadData] = useState(null);
  const navigate = useNavigate();

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    setError('');
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === 'application/pdf') {
        setFile(droppedFile);
      } else {
        setError('Please upload a valid PDF file.');
      }
    }
  }, []);

  const handleFileSelect = useCallback((e) => {
    setError('');
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type === 'application/pdf') {
        setFile(selectedFile);
      } else {
        setError('Please upload a valid PDF file.');
      }
    }
  }, []);

  const upload = async () => {
    if (!file) return;
    setIsUploading(true);
    setError('');
    
    try {
      const data = await uploadPdf(file);
      setUploadData(data);
      // Wait a moment so user can see success state, then navigate
      setTimeout(() => {
        navigate(`/chat/${data.document_id}`, { 
          state: { documentName: data.document_name }
        });
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.detail || 'An error occurred during upload.');
    } finally {
      setIsUploading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setError('');
    setUploadData(null);
  };

  return {
    isDragging,
    file,
    isUploading,
    error,
    uploadData,
    onDragOver: handleDragOver,
    onDragLeave: handleDragLeave,
    onDrop: handleDrop,
    onFileSelect: handleFileSelect,
    onUpload: upload,
    reset
  };
}
