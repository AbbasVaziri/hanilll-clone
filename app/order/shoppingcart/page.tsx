import ShoppingCartPage from "@/components/Order/shoppingcart/ShoppingCart";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "سبد خرید | هانیل",
  description: "",
};

export default function Page() {
  return (
    <div>
      <ShoppingCartPage />
    </div>
  );
}
