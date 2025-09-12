import { ChangeEvent, RefObject } from 'react';
import { Input } from './ui/Input';
import { Label } from './ui/Label';
import { IconPlus } from '@tabler/icons-react';

type Props = {
  inputRef: RefObject<HTMLInputElement | null>;
  onSelectFile: (e: ChangeEvent<HTMLInputElement>) => void;
  disabled: boolean;
};

export const FileSelect = ({ inputRef, onSelectFile, disabled }: Props) => {
  return (
    <div>
      <Input
        id="file-selector"
        className="hidden"
        type="file"
        multiple
        ref={inputRef}
        onChange={onSelectFile}
        disabled={disabled}
      />

      <Label
        className="w-fit cursor-pointer rounded-md border px-3 py-2 shadow transition-colors hover:bg-gray-200"
        htmlFor="file-selector"
      >
        <IconPlus className="mr-1 inline" />
        Select File
      </Label>
    </div>
  );
};
