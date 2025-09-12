import { PropsWithChildren } from 'react';

export const Container = ({ children }: PropsWithChildren) => (
  <div className="mx-auto flex h-full max-w-xl items-center justify-center">
    <div className="w-full rounded-md border bg-white p-4 shadow-xl">
      {children}
    </div>
  </div>
);
