import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MovieCard from "./MovieCard";
import Button from "../../../components/ui/Button";

const MovieCarousel = ({
  title,
  movies,
  cardSize = "medium",
  showViewAll = true,
}) => {
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollContainerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const checkScrollButtons = () => {
      const { scrollLeft, scrollWidth, clientWidth } = container;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    };

    checkScrollButtons();
    container.addEventListener("scroll", checkScrollButtons);
    window.addEventListener("resize", checkScrollButtons);

    return () => {
      container.removeEventListener("scroll", checkScrollButtons);
      window.removeEventListener("resize", checkScrollButtons);
    };
  }, [movies]);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const cardWidth =
      cardSize === "small" ? 144 : cardSize === "large" ? 208 : 176;
    const scrollAmount = cardWidth * 3;
    const targetScroll =
      direction === "left"
        ? container.scrollLeft - scrollAmount
        : container.scrollLeft + scrollAmount;

    container.scrollTo({
      left: targetScroll,
      behavior: "smooth",
    });
  };

  const handleViewAll = () => {
    navigate("/all-movies", { state: { section: title, movies } });
  };

  // ✅ تحسين السحب Drag على الهاتف
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let isDragging = false;
    let startX;
    let scrollLeft;

    const startDrag = (e) => {
      isDragging = true;
      container.classList.add("dragging");
      startX = e.pageX || e.touches?.[0].pageX;
      scrollLeft = container.scrollLeft;
    };

    const endDrag = () => {
      isDragging = false;
      container.classList.remove("dragging");
    };

    const onDragMove = (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX || e.touches?.[0].pageX;
      const walk = (x - startX) * 1.5;
      container.scrollLeft = scrollLeft - walk;
    };

    container.addEventListener("mousedown", startDrag);
    container.addEventListener("mouseup", endDrag);
    container.addEventListener("mouseleave", endDrag);
    container.addEventListener("mousemove", onDragMove, { passive: true });

    container.addEventListener("touchstart", startDrag, { passive: true });
    container.addEventListener("touchend", endDrag, { passive: true });
    container.addEventListener("touchmove", onDragMove, { passive: true });

    return () => {
      container.removeEventListener("mousedown", startDrag);
      container.removeEventListener("mouseup", endDrag);
      container.removeEventListener("mouseleave", endDrag);
      container.removeEventListener("mousemove", onDragMove);

      container.removeEventListener("touchstart", startDrag);
      container.removeEventListener("touchend", endDrag);
      container.removeEventListener("touchmove", onDragMove);
    };
  }, []);

  if (!movies || movies.length === 0) {
    return (
      <div className="mb-8 lg:mb-12">
        <div className="flex items-center justify-between mb-4 px-4 lg:px-8">
          <h2 className="text-xl lg:text-2xl font-semibold text-white">
            {title}
          </h2>
        </div>
        <div className="px-4 lg:px-8">
          <div className="flex space-x-4 overflow-hidden">
            {[...Array(18)].map((_, index) => (
              <div
                key={index}
                className={`flex-shrink-0 ${
                  cardSize === "small"
                    ? "w-32 h-48"
                    : cardSize === "large"
                    ? "w-48 h-72"
                    : "w-40 h-60"
                } bg-surface rounded-lg animate-pulse`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8 lg:mb-12 group">
      <div className="flex items-center justify-between mb-4 px-4 lg:px-8">
        <h2 className="text-xl lg:text-2xl font-semibold text-white group-hover:text-primary transition-colors duration-300">
          {title}
        </h2>
        {showViewAll && movies.length > 12 && (
          <Button
            variant="link"
            size="sm"
            iconName="ArrowRight"
            iconPosition="right"
            onClick={handleViewAll}
            className="text-text-secondary hover:text-primary transition-colors duration-300"
          >
            View All
          </Button>
        )}
      </div>

      <div className="relative">
        <Button
          variant="ghost"
          size="lg"
          shape="circle"
          iconName="ChevronLeft"
          onClick={() => scroll("left")}
          disabled={!canScrollLeft}
          className={`absolute left-2 top-1/2 transform -translate-y-1/2 z-30 bg-background/80 backdrop-blur-sm text-white hover:bg-background/90 border-0 shadow-elevation transition-all duration-300 ${
            canScrollLeft
              ? "opacity-100 scale-100"
              : "opacity-0 scale-95 pointer-events-none"
          }`}
          aria-label="Scroll left"
        />

        <Button
          variant="ghost"
          size="lg"
          shape="circle"
          iconName="ChevronRight"
          onClick={() => scroll("right")}
          disabled={!canScrollRight}
          className={`absolute right-2 top-1/2 transform -translate-y-1/2 z-30 bg-background/80 backdrop-blur-sm text-white hover:bg-background/90 border-0 shadow-elevation transition-all duration-300 ${
            canScrollRight
              ? "opacity-100 scale-100"
              : "opacity-0 scale-95 pointer-events-none"
          }`}
          aria-label="Scroll right"
        />

        <div
          ref={scrollContainerRef}
          className="flex space-x-3 lg:space-x-4 overflow-x-auto px-4 lg:px-8 py-2 scrollbar-hide cursor-grab"
          style={{
            scrollSnapType: "x proximity", // ✅ أفضل من mandatory
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            willChange: "transform",
          }}
        >
          {movies.map((movie, index) => (
            <div key={movie.id || index} style={{ scrollSnapAlign: "start" }}>
              <MovieCard movie={movie} size={cardSize} />
            </div>
          ))}
        </div>

        <style>{`
          .scrollbar-hide::-webkit-scrollbar { display: none; }
          .dragging { cursor: grabbing !important; user-select: none; }
        `}</style>

        <div className="absolute left-0 top-0 bottom-0 w-8 lg:w-16 bg-gradient-to-r from-background to-transparent pointer-events-none z-20" />
        <div className="absolute right-0 top-0 bottom-0 w-8 lg:w-16 bg-gradient-to-l from-background to-transparent pointer-events-none z-20" />
      </div>
    </div>
  );
};

export default MovieCarousel;
