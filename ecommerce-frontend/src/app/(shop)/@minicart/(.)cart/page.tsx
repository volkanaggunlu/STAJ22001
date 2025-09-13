import CartModal from "./CartModal";
import { getCart } from "@/ecommerce/cart";

const MiniCart = async () => {
  
    const cart = await getCart();
  
    return (
      <CartModal initialCart={cart} />
    );
  
  }

export default MiniCart;