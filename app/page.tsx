'use client';

import { ChangeEvent, useRef, useState } from 'react';
import { ActionButtons } from '@/components/ActionButtons';
import { Container } from '@/components/Container';
import { FileList } from '@/components/FileList';
import { FileSelect } from '@/components/FileSelect';
import { TFile } from '@/lib/types';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function Home() {
  const [files, setFiles] = useState<TFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const ref = useRef<HTMLInputElement>(null);

  const handleRemove = (id: string) => {
    setFiles((prev) => prev.filter((file) => file.id !== id));
  };

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;

    const selectedFiles = Array.from(e.target.files).map((file) => ({
      id: file.name,
      file,
      progress: 0,
      uploaded: false,
    }));

    setFiles((prevState) => [...prevState, ...selectedFiles]);

    if (ref.current) {
      e.target.value = '';
    }
  };

  const handleUpload = async () => {
    if (isUploading || files.length === 0) return;

    setIsUploading(true);

    const uploadedFiles = files.map(async (uploadingFile) => {
      const formData = new FormData();
      formData.append('file', uploadingFile.file);

      try {
        await axios.post('https://httpbin.org/post', formData, {
          onUploadProgress(progressEvent) {
            const progress = Math.round(
              (progressEvent.loaded * 100) / (progressEvent.total || 1),
            );

            setFiles((prevState) =>
              prevState.map((file) =>
                file.id === uploadingFile.id
                  ? { ...uploadingFile, progress }
                  : file,
              ),
            );
          },
        });

        setFiles((prevState) =>
          prevState.map((file) =>
            file.id === uploadingFile.id ? { ...file, uploaded: true } : file,
          ),
        );
      } catch (error) {
        console.error(error);

        toast.error('Something went wrong!');
      }
    });

    await Promise.all(uploadedFiles);

    setIsUploading(false);

    toast.success('Files have been uploaded successfully."');
  };

  const handleClearFiles = () => setFiles([]);

  return (
    <Container>
      <div className="flex gap-4">
        <FileSelect
          inputRef={ref}
          onSelectFile={handleFileSelect}
          disabled={isUploading}
        />

        <ActionButtons
          onUpload={handleUpload}
          onClear={handleClearFiles}
          disabled={files.length === 0 || isUploading}
        />
      </div>

      <FileList files={files} onRemove={handleRemove} />
    </Container>
  );
}
