import { useCallback, useEffect, useMemo, useState } from 'react';
import { getProjectImageConfig, getProjectImages } from '../../data/projectsData';

export default function ProjectImageCarousel({ projectId }) {
  const imageConfig = getProjectImageConfig(projectId);
  const images = useMemo(() => getProjectImages(projectId), [projectId]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [projectId]);

  useEffect(() => {
    if (currentIndex >= images.length && images.length > 0) {
      setCurrentIndex(0);
    }
  }, [currentIndex, images.length]);

  const goTo = useCallback(
    (direction) => {
      if (images.length <= 1) return;
      setCurrentIndex((index) => (index + direction + images.length) % images.length);
    },
    [images.length],
  );

  const goToIndex = useCallback((index) => {
    setCurrentIndex(index);
  }, []);

  const placeholder = imageConfig?.placeholder;
  const hasImages = images.length > 0;

  return (
    <div className="project-carousel">
      {hasImages ? (
        <>
          <div className="project-carousel-track">
            {images.map((image, index) => (
              <img
                key={image.src}
                src={image.src}
                alt={`${image.alt} screenshot`}
                className={`project-carousel-image${index === currentIndex ? ' active' : ''}`}
                loading={index <= 1 ? 'eager' : 'lazy'}
              />
            ))}
          </div>

          {images.length > 1 && (
            <>
              <button
                type="button"
                className="project-carousel-btn project-carousel-btn-prev"
                onClick={() => goTo(-1)}
                aria-label="Previous screenshot"
              >
                <i className="fas fa-chevron-left" />
              </button>
              <button
                type="button"
                className="project-carousel-btn project-carousel-btn-next"
                onClick={() => goTo(1)}
                aria-label="Next screenshot"
              >
                <i className="fas fa-chevron-right" />
              </button>
              <div className="project-carousel-dots">
                {images.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    className={`project-carousel-dot${index === currentIndex ? ' active' : ''}`}
                    onClick={() => goToIndex(index)}
                    aria-label={`View screenshot ${index + 1} of ${images.length}`}
                  />
                ))}
              </div>
            </>
          )}
        </>
      ) : (
        placeholder && (
          <div
            className="project-carousel-placeholder"
            style={{ background: placeholder.gradient }}
          >
            <i className={placeholder.icon} />
          </div>
        )
      )}
    </div>
  );
}
