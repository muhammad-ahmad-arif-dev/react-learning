import axios from 'axios';
import { useState } from 'react';
import { formatMoney } from '../../utils/money';
import './CartItemDetails.css';

export function CartItemDetails({ cartItem, loadCart }) {

  const [isQuantityUpdating, setIsQuantityUpdating] = useState(false);
  const [quantity, setQuantity] = useState(cartItem.quantity);

  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`);
    await loadCart();
  };

  const updateCartItemQuantity = async () => {

    if (!isQuantityUpdating) {
      setIsQuantityUpdating(true);
    } else {
      await axios.put(`/api/cart-items/${cartItem.productId}`, {
        quantity: Number(quantity)
      });
      await loadCart();
      setIsQuantityUpdating(false);
    }

  }

  return (
    <>
      <img className="product-image" src={cartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">
          {cartItem.product.name}
        </div>
        <div className="product-price">
          {formatMoney(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            Quantity:
            {
              isQuantityUpdating ?
                (
                  <input
                    className="quantity-input"
                    type="text"
                    value={quantity}
                    onChange={(event) => {
                      setQuantity(event.target.value);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') {
                        updateCartItemQuantity();
                      }
                      if (event.key === 'Escape') {
                        setQuantity(cartItem.quantity);
                        setIsQuantityUpdating(false);
                      }
                    }}
                  />
                )
                :
                <span className="quantity-label">{cartItem.quantity}</span>
            }
          </span>
          <span className="update-quantity-link link-primary"
            onClick={updateCartItemQuantity}>
            Update
          </span>
          <span className="delete-quantity-link link-primary"
            onClick={deleteCartItem}>
            Delete
          </span>
        </div>
      </div>
    </>
  );
};



