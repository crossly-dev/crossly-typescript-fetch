import { exists, mapValues } from '../../runtime.ts';
export interface ListWholesaleOrdersItem {
  paymentMethod: string;
  orderId?: string | null;
  buyerUserId?: string | null;
  buyerEmail?: string | null;
  buyerName?: string | null;
  status: string;
  funding: string;
  invoiceId?: string | null;
  shippedAt?: Date | null;
  purchaseOrderRef?: string | null;
  createdAt: Date;
  lines: number;
  totalCents: number;
}

export function ListWholesaleOrdersItemFromJSON(json: any): ListWholesaleOrdersItem {
  return ListWholesaleOrdersItemFromJSONTyped(json, false);
}

export function ListWholesaleOrdersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleOrdersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'paymentMethod': json['paymentMethod'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'buyerUserId': !exists(json, 'buyerUserId') ? undefined : json['buyerUserId'],
    'buyerEmail': !exists(json, 'buyerEmail') ? undefined : json['buyerEmail'],
    'buyerName': !exists(json, 'buyerName') ? undefined : json['buyerName'],
    'status': json['status'],
    'funding': json['funding'],
    'invoiceId': !exists(json, 'invoiceId') ? undefined : json['invoiceId'],
    'shippedAt': !exists(json, 'shippedAt') ? undefined : (json['shippedAt'] === null ? null : new Date(json['shippedAt'])),
    'purchaseOrderRef': !exists(json, 'purchaseOrderRef') ? undefined : json['purchaseOrderRef'],
    'createdAt': (new Date(json['createdAt'])),
    'lines': json['lines'],
    'totalCents': json['totalCents'],
  };
}

export function ListWholesaleOrdersItemToJSON(value?: ListWholesaleOrdersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'paymentMethod': value.paymentMethod,
    'orderId': value.orderId,
    'buyerUserId': value.buyerUserId,
    'buyerEmail': value.buyerEmail,
    'buyerName': value.buyerName,
    'status': value.status,
    'funding': value.funding,
    'invoiceId': value.invoiceId,
    'shippedAt': value.shippedAt === undefined ? undefined : (value.shippedAt === null ? null : value.shippedAt.toISOString()),
    'purchaseOrderRef': value.purchaseOrderRef,
    'createdAt': (value.createdAt.toISOString()),
    'lines': value.lines,
    'totalCents': value.totalCents,
  };
}

