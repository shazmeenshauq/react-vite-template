import React, { Suspense } from 'react';
import PropTypes from 'prop-types';

const DefaultFallback = () => (
  <div className="flex items-center justify-center min-h-50">
    <div className="flex flex-col items-center gap-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-(--primary)"></div>
      <p className="text-(--muted-foreground)">Loading...</p>
    </div>
  </div>
);

const SuspenseBoundary = ({ children, fallback }) => {
  return (
    <Suspense fallback={fallback || <DefaultFallback />}>{children}</Suspense>
  );
};

SuspenseBoundary.propTypes = {
  children: PropTypes.node.isRequired,
  fallback: PropTypes.node,
};

export default SuspenseBoundary;
