import { IconFile, IconX } from '@tabler/icons-react';
import { Button } from './ui/Button';
import { Progress } from './ui/Progress';
import { TFile } from '@/lib/types';
import { formatFileSize } from '@/lib/utils';

type Props = {
  file: TFile;

  onRemove: (id: string) => void;
};

export const FileItem = ({ file, onRemove }: Props) => {
  return (
    <div className="bg-grayscale-700 w-full space-y-2 rounded-md p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <IconFile size={40} className="text-primary-500" />

          <div className="flex flex-col">
            <span className="font-medium">{file.file.name}</span>

            <div className="text-grayscale-400 flex items-center gap-2 text-xs">
              <span>{formatFileSize(file.file.size)}</span>

              <span>•</span>

              <span>{file.file.type || 'Unknown type'}</span>
            </div>
          </div>
        </div>

        <Button
          variant="destructive"
          size="lg"
          onClick={() => onRemove(file.id)}
        >
          <IconX size={16} />
        </Button>
      </div>

      <div className="text-right text-xs">
        {file.uploaded ? 'Completed' : `${Math.round(file.progress)}%`}
      </div>

      <Progress value={file.progress} />
    </div>
  );
};
