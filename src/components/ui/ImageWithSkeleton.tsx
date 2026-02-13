import { useState, ImgHTMLAttributes } from "react";
import "./ImageWithSkeleton.css";

interface ImageWithSkeletonProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
}

export function ImageWithSkeleton({
  src,
  alt,
  className = "",
  aspectRatio = "1/1",
  ...props
}: ImageWithSkeletonProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    setIsLoaded(true);
    setIsError(true);
  };

  return (
    <div
      className={`image-skeleton-wrapper ${className}`}
      style={{ aspectRatio }}
    >
      {!isLoaded && <div className="image-skeleton-loader" />}

      {!isError ? (
        <img
          src={src}
          alt={alt}
          className={`image-content ${isLoaded ? "loaded" : "loading"}`}
          onLoad={handleLoad}
          onError={handleError}
          loading="lazy"
          {...props}
        />
      ) : (
        <div className="image-error-fallback">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
        </div>
      )}
    </div>
  );
}
