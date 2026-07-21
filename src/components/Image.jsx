import React, { useState, useEffect, useRef } from 'react';

const FallbackIcon = () => (
  <div className="absolute inset-0 flex items-center justify-center bg-espresso/5 text-espresso/20">
    <span className="font-serif italic text-lg md:text-xl">M D</span>
  </div>
);

const Image = ({ 
  src, 
  alt = '', 
  className = '', 
  loading = 'lazy',
  objectFit = 'cover',
  ...props 
}) => {
  const [status, setStatus] = useState('loading'); // loading, loaded, error
  const [currentSrc, setCurrentSrc] = useState(src);
  const [retryCount, setRetryCount] = useState(0);
  const maxRetries = 3;
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (!src) {
      setStatus('error');
      return;
    }
    // Reset state when src changes
    setCurrentSrc(src);
    setStatus('loading');
    setRetryCount(0);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [src]);

  const handleLoad = () => {
    setStatus('loaded');
  };

  const handleError = () => {
    if (retryCount < maxRetries) {
      // Exponential backoff
      const delay = Math.pow(2, retryCount) * 1000;
      timeoutRef.current = setTimeout(() => {
        setRetryCount(prev => prev + 1);
        // Append a cache-buster to force re-fetch
        setCurrentSrc(`${src}${src.includes('?') ? '&' : '?'}retry=${retryCount + 1}`);
      }, delay);
    } else {
      setStatus('error');
      console.error(`Failed to load image after ${maxRetries} retries:`, src);
    }
  };

  return (
    <div className={`relative overflow-hidden bg-espresso/5 ${className}`} {...props}>
      {/* Skeleton / Loading state */}
      {status === 'loading' && (
        <div className="absolute inset-0 bg-espresso/10 animate-pulse"></div>
      )}

      {/* Actual Image */}
      {status !== 'error' && currentSrc && (
        <img
          src={currentSrc}
          alt={alt}
          loading={loading}
          onLoad={handleLoad}
          onError={handleError}
          className={`w-full h-full object-${objectFit} transition-opacity duration-700 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Error / Fallback state */}
      {status === 'error' && <FallbackIcon />}
    </div>
  );
};

export default Image;
