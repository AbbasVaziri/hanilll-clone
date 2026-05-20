export interface ShoppingData {
  status: string;
  data: Data;
}

export interface ShoppingValidate {
  status: string;
  message: string;
  data: Data;
}

export interface Data {
  cart: Cart;
  discountDetails: Discount;
  discount: Discount;
  isValid: boolean;
}

export interface Cart {
  items: Item[];
  createdAt: number;
  updatedAt: number;
  originalTotal: number;
  subtotal: number;
  totalAmount: number;
  totalDiscount: number;
  appliedDiscount: AppliedDiscount;
  products: Product[];
}

export interface AppliedDiscount {
  code: string;
  discountID: string;
  amount: number;
  applicationType: string;
  applicableItems: string[];
}

export interface Item {
  productType: string;
  productID: string;
  addedAt: number;
  title: string;
  instructor: string;
  original: number;
  imageUrl: string;
  final: number;
}

export interface Product {
  _id: string;
  title: string;
  price: number;
  discountValue: null;
  discountedPrice: number;
  instructor: string;
}

export interface Discount {
  _id: string;
  code: string;
  discountType: string;
  discountValue: number;
  applicationType: string;
}

export interface Data {
  cart: Cart;
}

export interface Cart {
  items: Item[];
  createdAt: number;
  updatedAt: number;
  originalTotal: number;
  totalAmount: number;
  totalDiscount: number;
  products: Product[];
}

export interface Item {
  productType: string;
  productID: string;
  addedAt: number;
  originalPrice: number;
  finalPrice: number;
  productDetails: ProductDetails;
}

export interface ProductDetails {
  title: string;
  imageUrl: string;
  instructor: Instructor;
  courseDiscount: null;
}

export interface Instructor {
  id: string;
  name: string;
  profilePicture: string;
}

export interface CheckoutOrdersT {
  status: string;
  data: Data;
}

export interface Data {
  order: Order;
  paymentUrl: string;
}

export interface Order {
  userID: string;
  items: Item[];
  orderDateTime: number;
  totalAmount: number;
  status: string;
  _id: string;
  __v: number;
  paymentAuthority: string;
}

export interface Item {
  productType: string;
  productID: string;
  price: number;
  _id: string;
}

export interface PaymentResult {
  status: string;
  results: number;
  total: number;
  data: Data;
}

export interface Data {
  orders: Order[];
}

export interface Order {
  _id: string;
  userID: string;
  items: Item[];
  discountID: string;
  orderDateTime: number;
  totalAmount: number;
  status: string;
  paymentAuthority: string;
  paymentDetails: PaymentDetails;
}

export interface Item {
  productType: string;
  productID: string;
  addedAt: number;
  title: string;
  slug: string;
  instructor: string;
  imageUrl: string;
  price: number;
}

export interface PaymentDetails {
  refId: string;
  cardPan: string;
  fee: number;
  paidAt: Date;
}

export interface UserOrders {
  status: string;
  data: DataOrder;
}

export interface DataOrder {
  order: OrderUser;
}

export interface OrderUser {
  _id: string;
  userID: string;
  items: Item[];
  orderDateTime: number;
  totalAmount: number;
  status: string;
  __v: number;
}

export interface Item {
  productType: string;
  productID: string;
  addedAt: number;
  title: string;
  slug: string;
  instructor: string;
  finalPrice: number;
  imageUrl: string;
}
