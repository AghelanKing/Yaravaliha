import { OrderProps } from "@/lib/difintions";
import OrderDetails from "./OrderDetails";

function Order({ order }: OrderProps) {
  return <OrderDetails order={order} />;
}

export default Order;
