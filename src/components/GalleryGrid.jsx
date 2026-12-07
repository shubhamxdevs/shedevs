import { useEffect, useState } from "react";
import { FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./GalleryGrid.css";

export default function GalleryGrid({ items = [] }) {
  const [index, setIndex] = useState(null);

  const isOpen = index !== null;
  const close = () => setIndex(null);
  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, items.length]);

  if (items.length === 0) {
    return <p className="empty">No images found.</p>;
  }

  const current = isOpen ? items[index] : null;

  return (
    <>
      <div className="gallery-grid">
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className="gallery-item"
            onClick={() => setIndex(i)}
            aria-label={`Open ${item.title || item.category} image`}
          >
            <img src={item.image} alt={item.title || item.category} loading="lazy" />
            <span className="gallery-item__label">
              {item.title || item.category}
            </span>
          </button>
        ))}
      </div>

      {current && (
        <div className="lightbox" onClick={close}>
          <button
            type="button"
            className="lightbox__close"
            onClick={close}
            aria-label="Close"
          >
            <FiX />
          </button>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous image"
          >
            <FiChevronLeft />
          </button>

          <img
            src={current.image}
            alt={current.title || current.category}
            onClick={(e) => e.stopPropagation()}
          />

          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next image"
          >
            <FiChevronRight />
          </button>

          <div className="lightbox__caption" onClick={(e) => e.stopPropagation()}>
            {current.title || current.category} &middot; {index + 1} / {items.length}
          </div>
        </div>
      )}
    </>
  );
}