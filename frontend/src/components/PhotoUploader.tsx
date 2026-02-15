'use client';

import { useState, useRef, useEffect } from 'react';
import { apiClient, PhotoUploadResponse } from '@/lib/api-client';
import { Upload, X, Image as ImageIcon, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export default function PhotoUploader() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [eventId, setEventId] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState<PhotoUploadResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return;
    }
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setError(null);
    setUploadResult(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError('Please select a file');
      return;
    }

    setUploading(true);
    setError(null);
    setUploadResult(null);

    try {
      const result = await apiClient.uploadPhotos(eventId || '', [selectedFile]);
      setUploadResult(result);
      setSelectedFile(null);
      setPreviewUrl(null);
      setEventId('');

      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to upload photo. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const clearSelection = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Cleanup preview URL on unmount
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  return (
    <div className="space-y-5">
      <div className="text-center">
        <h2 className="text-xl font-bold text-foreground mb-1">Upload Photo</h2>
        <p className="text-sm text-muted-foreground">Tap to select or drag and drop</p>
      </div>

      <div className="space-y-4">
        <div
          className={`
            border-2 border-dashed rounded-lg min-h-[180px] flex items-center justify-center relative overflow-hidden transition-all cursor-pointer
            ${isDragging ? 'border-primary bg-primary/5 scale-[1.01]' : 'border-input hover:border-primary/50'}
            ${selectedFile ? 'p-0 border-transparent' : 'p-8'}
          `}
          onClick={triggerFileInput}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/gif,image/webp"
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />

          {previewUrl ? (
            <div className="relative w-full aspect-[16/10]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt="Preview of selected photo"
                className="w-full h-full object-cover rounded-md"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-between p-4 rounded-md">
                <span className="text-white text-xs font-medium truncate max-w-[70%]">
                  {selectedFile?.name}
                </span>
                <button
                  onClick={clearSelection}
                  className="bg-white/90 hover:bg-white text-black rounded-full p-1.5 transition-transform hover:scale-110"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 py-4">
              <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center">
                <Upload className="w-6 h-6 text-muted-foreground" />
              </div>
              <div className="text-center">
                <span className="block text-sm font-semibold text-foreground mb-1">
                  Tap to upload photo
                </span>
                <span className="text-xs text-muted-foreground">
                  or drag and drop here
                </span>
              </div>
              <span className="text-[11px] text-muted-foreground bg-secondary px-2.5 py-1 rounded-full">
                JPG, PNG, GIF, WebP • Max 10MB
              </span>
            </div>
          )}
        </div>

        <div>
          <label htmlFor="event-id" className="block text-sm font-semibold text-foreground mb-2">
            Event ID
            <span className="text-muted-foreground font-normal text-xs ml-1">(Optional)</span>
          </label>
          <input
            id="event-id"
            type="text"
            value={eventId}
            onChange={(e) => setEventId(e.target.value)}
            placeholder="e.g., wedding-2024"
            disabled={uploading}
            className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>

        <button
          onClick={handleUpload}
          disabled={!selectedFile || uploading}
          className="inline-flex items-center justify-center w-full h-11 rounded-md bg-primary text-primary-foreground font-medium transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none"
        >
          {uploading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Upload className="mr-2 h-4 w-4" />
              Upload Photo
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="p-3.5 text-sm text-destructive-foreground bg-destructive/10 border border-destructive/20 rounded-md flex items-center gap-3 animate-in fade-in slide-in-from-top-1">
          <AlertCircle className="h-4.5 w-4.5 shrink-0" />
          {error}
        </div>
      )}

      {uploadResult && (
        <div className="p-5 bg-green-500/10 border border-green-500/20 rounded-md text-center animate-in fade-in slide-in-from-top-2">
          <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400" />
          </div>
          <div className="text-foreground font-semibold mb-1">Upload Successful!</div>
          <p className="text-sm text-muted-foreground">
            Your photo has been added to the event.
            {uploadResult.photos && uploadResult.photos.length > 0 && ` (Photo ID: ${uploadResult.photos[0].photoId.substring(0, 8)}...)`}
          </p>
        </div>
      )}
    </div>
  );
}
