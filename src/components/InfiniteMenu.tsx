import React, { useRef, useState, useEffect } from "react";
import "./InfiniteMenu.css";

interface MenuItem {
  image: string;
  link?: string;
  title: string;
  description: string;
}

interface InfiniteMenuProps {
  items: MenuItem[];
}

const InfiniteMenu: React.FC<InfiniteMenuProps> = ({ items }) => {
  const [activeItem, setActiveItem] = useState<number | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [currentPos, setCurrentPos] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - startPos.x;
    const deltaY = e.clientY - startPos.y;
    
    setCurrentPos({
      x: currentPos.x + deltaX,
      y: currentPos.y + deltaY
    });
    
    setStartPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleItemClick = (item: MenuItem) => {
    if (item.link) {
      window.open(item.link, '_blank');
    }
  };

  return (
    <div 
      id="infinite-grid-menu-canvas"
      ref={canvasRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      data-testid="infinite-menu"
    >
      <div 
        className="menu-grid"
        style={{
          transform: `translate(${currentPos.x}px, ${currentPos.y}px)`
        }}
      >
        {items.map((item, index) => (
          <div
            key={index}
            className={`menu-item ${activeItem === index ? 'active' : 'inactive'}`}
            onMouseEnter={() => setActiveItem(index)}
            onMouseLeave={() => setActiveItem(null)}
            onClick={() => handleItemClick(item)}
            data-testid={`menu-item-${index}`}
          >
            <img 
              src={item.image}
              alt={item.title}
              className="menu-item-image"
            />
            <div className="menu-item-content">
              <h3 className="menu-item-title">{item.title}</h3>
              <p className="menu-item-description">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      {activeItem !== null && (
        <>
          <div className={`face-title ${activeItem !== null ? 'active' : 'inactive'}`}>
            {items[activeItem]?.title}
          </div>
          <div className={`face-description ${activeItem !== null ? 'active' : 'inactive'}`}>
            {items[activeItem]?.description}
          </div>
          <button className={`action-button ${activeItem !== null ? 'active' : 'inactive'}`}>
            <span className="action-button-icon">→</span>
          </button>
        </>
      )}
    </div>
  );
};

export default InfiniteMenu;
