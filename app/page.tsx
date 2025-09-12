'use client';

import { Container } from '@/components/Container';
import { FileList } from '@/components/FileList';
import { FileSelect } from '@/components/FileSelect';
import { TFile } from '@/lib/types';
import { ChangeEvent, useRef, useState } from 'react';

export default function Home() {
  const [files, setFiles] = useState<TFile[]>([]);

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

  return (
    <Container>
      <div className="flex gap-4">
        <FileSelect
          inputRef={ref}
          onSelectFile={handleFileSelect}
          disabled={false}
        />
      </div>

      <FileList files={files} onRemove={handleRemove} />
    </Container>
  );
}
