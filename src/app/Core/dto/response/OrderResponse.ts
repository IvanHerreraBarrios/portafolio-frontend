import {OrderDetailResponse} from "./OrderDetailResponse";

export interface OrderResponse {
  id?: number;
  total?: number;
  status?: string;
  customerId?: number;
  orderDetails?: OrderDetailResponse[];
  creationDate?: string; // ISO date string
}
