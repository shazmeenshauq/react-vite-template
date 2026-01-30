import React, { Suspense } from 'react';

const DefaultFallback = () => (
  <div className="flex items-center justify-center min-h-50">
    <div className="flex flex-col items-center gap-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-(--primary)"></div>
      <p className="text-(--muted-foreground)">Loading...</p>
    </div>
  </div>
);

interface SuspenseBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

const SuspenseBoundary: React.FC<SuspenseBoundaryProps> = ({ children, fallback }) => {
  return (
    <Suspense fallback={fallback || <DefaultFallback />}>{children}</Suspense>
  );
};

export default SuspenseBoundary;
