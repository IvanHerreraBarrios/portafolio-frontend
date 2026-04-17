import {OrderDetailRequest} from "./OrderDetailRequest";

export interface OrderRequest {
  total?: number;
  customerId?: number;
  orderDetails?: OrderDetailRequest[];
}
