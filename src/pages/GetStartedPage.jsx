
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoadingSpinner from '@/components/LoadingSpinner';

const GetStartedPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to the booking page instead of a generic get started
    navigate('/book-demo', { replace: true });
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <LoadingSpinner />
    </div>
  );
};

export default GetStartedPage;
