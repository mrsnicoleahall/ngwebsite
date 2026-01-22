import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-[60vh] w-full">
    <Loader2 className="h-10 w-10 animate-spin text-teal-500" />
    <span className="sr-only">Loading...</span>
  </div>
);

export default LoadingSpinner;