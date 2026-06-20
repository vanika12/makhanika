import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart, updateQuantity, clearCart, selectCartItems, selectCartTotal, selectCartCount } from '../redux/slices/cartSlice';
import { toast } from 'react-toastify';

export const useCart = () => {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const count = useSelector(selectCartCount);
  const { coupon, discount } = useSelector((state) => state.cart);

  const add = (product, quantity = 1) => {
    dispatch(addToCart({ product, quantity }));
    toast.success(`${product.name} added to cart!`, { icon: '🛒' });
  };

  const remove = (id) => {
    dispatch(removeFromCart(id));
    toast.info('Item removed from cart');
  };

  const updateQty = (id, quantity) => {
    dispatch(updateQuantity({ id, quantity }));
  };

  const clear = () => {
    dispatch(clearCart());
  };

  const SHIPPING_THRESHOLD = 499;
  const SHIPPING = total >= SHIPPING_THRESHOLD ? 0 : 49;
  const TAX = Math.round((total - discount) * 0.05 * 100) / 100;
  const grandTotal = Math.round((total - discount + SHIPPING + TAX) * 100) / 100;

  return { items, total, count, coupon, discount, SHIPPING, TAX, grandTotal, add, remove, updateQty, clear };
};
