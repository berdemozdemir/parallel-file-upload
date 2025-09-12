import { TFile } from '@/lib/types';
import { FileItem } from './FileItem';

type Props = {
  files: TFile[];

  onRemove: (id: string) => void;
};

export const FileList = ({ files, onRemove }: Props) => {
  return (
    <div className="space-y-4">
      {files.map((file) => (
        <FileItem key={file.id} file={file} onRemove={onRemove} />
      ))}
    </div>
  );
};
