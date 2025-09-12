import { TFile } from '@/lib/types';
import { FileItem } from './FileItem';

type Props = {
  files: TFile[];

  onRemove: (id: string) => void;
};

export const FileList = ({ files, onRemove }: Props) => {
  return (
    <div className="flex max-h-[70vh] min-h-20 w-full flex-col items-center justify-center gap-4 overflow-y-auto">
      {files.map((file) => (
        <FileItem key={file.id} file={file} onRemove={onRemove} />
      ))}

      {files.length === 0 && (
        <p className="my-auto h-full text-center text-sm text-gray-400">
          No files to display. Please select or upload files.
        </p>
      )}
    </div>
  );
};
