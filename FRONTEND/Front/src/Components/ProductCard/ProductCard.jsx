import './ProductCard.css';
import { useState } from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  const [imgError, setImgError] = useState(false);
  
  // Convert HTTP to HTTPS for Unsplash images
  const getImageUrl = () => {
    if (!product.imageUrl) return 'https://via.placeholder.com/200x200';
    
    // Replace http with https for Unsplash images
    if (product.imageUrl.includes('unsplash.com')) {
      return product.imageUrl.replace('http://', 'https://');
    }
    return product.imageUrl;
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img 
          src={imgError ? 'https://via.placeholder.com/200x200' : getImageUrl()}
          alt={product.name}
          onError={() => setImgError(true)}
        />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-price-section">
          <span className="product-price">₹{product.price}</span>
          {product.originalPrice && (
            <>
              <span className="product-original-price">₹{product.originalPrice}</span>
              <span className="product-discount">
                {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off
              </span>
            </>
          )}
        </div>
        <button 
          onClick={() => onAddToCart(product)}
          className="add-to-cart-btn"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;