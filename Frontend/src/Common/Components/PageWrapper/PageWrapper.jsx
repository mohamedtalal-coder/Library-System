import React from 'react';

const PageWrapper = ({ children }) => {
  return (
    <div className="pt-24 px-6 md:px-12 min-h-screen bg-surface page-fade">
      <div className="max-w-full mx-auto">
        {children}
      </div>
    </div>
  );
};

export default PageWrapper;