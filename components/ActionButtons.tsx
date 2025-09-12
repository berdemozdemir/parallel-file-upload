import { IconTrash, IconUpload } from '@tabler/icons-react';
import { Button } from './ui/Button';

type Props = {
  disabled: boolean;

  onUpload: () => void;
  onClear: () => void;
};

export const ActionButtons = ({ onUpload, onClear, disabled }: Props) => {
  return (
    <div className="flex items-center gap-4">
      <Button disabled={disabled} onClick={onUpload}>
        <IconUpload />
        Upload
      </Button>

      <Button disabled={disabled} onClick={onClear}>
        <IconTrash />
        Clear
      </Button>
    </div>
  );
};
