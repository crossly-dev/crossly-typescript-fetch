import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerWholesalePrebooksItem {
  dropName: string;
  sellerUserId: string;
  sellerName?: string | null;
  shipBy?: string | null;
  id: string;
  dropId: string;
  buyerUserId: string;
  buyerName?: string | null;
  buyerEmail?: string | null;
  platformListingId?: string | null;
  title?: string | null;
  quantity: number;
  depositCents: number;
  balanceCents: number;
  status: ListBuyerWholesalePrebooksItemStatusEnum;
  invoiceId?: string | null;
  invoiceNumber?: string | null;
  balanceDueAt?: Date | null;
  createdAt: Date;
}

export enum ListBuyerWholesalePrebooksItemStatusEnum {
  Cancelled = 'cancelled',
  Failed = 'failed',
  Paid = 'paid',
  AwaitingRelease = 'awaiting_release',
  Invoiced = 'invoiced'
}

export function ListBuyerWholesalePrebooksItemFromJSON(json: any): ListBuyerWholesalePrebooksItem {
  return ListBuyerWholesalePrebooksItemFromJSONTyped(json, false);
}

export function ListBuyerWholesalePrebooksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerWholesalePrebooksItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dropName': json['dropName'],
    'sellerUserId': json['sellerUserId'],
    'sellerName': !exists(json, 'sellerName') ? undefined : json['sellerName'],
    'shipBy': !exists(json, 'shipBy') ? undefined : json['shipBy'],
    'id': json['id'],
    'dropId': json['dropId'],
    'buyerUserId': json['buyerUserId'],
    'buyerName': !exists(json, 'buyerName') ? undefined : json['buyerName'],
    'buyerEmail': !exists(json, 'buyerEmail') ? undefined : json['buyerEmail'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'quantity': json['quantity'],
    'depositCents': json['depositCents'],
    'balanceCents': json['balanceCents'],
    'status': json['status'],
    'invoiceId': !exists(json, 'invoiceId') ? undefined : json['invoiceId'],
    'invoiceNumber': !exists(json, 'invoiceNumber') ? undefined : json['invoiceNumber'],
    'balanceDueAt': !exists(json, 'balanceDueAt') ? undefined : (json['balanceDueAt'] === null ? null : new Date(json['balanceDueAt'])),
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ListBuyerWholesalePrebooksItemToJSON(value?: ListBuyerWholesalePrebooksItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'dropName': value.dropName,
    'sellerUserId': value.sellerUserId,
    'sellerName': value.sellerName,
    'shipBy': value.shipBy,
    'id': value.id,
    'dropId': value.dropId,
    'buyerUserId': value.buyerUserId,
    'buyerName': value.buyerName,
    'buyerEmail': value.buyerEmail,
    'platformListingId': value.platformListingId,
    'title': value.title,
    'quantity': value.quantity,
    'depositCents': value.depositCents,
    'balanceCents': value.balanceCents,
    'status': value.status,
    'invoiceId': value.invoiceId,
    'invoiceNumber': value.invoiceNumber,
    'balanceDueAt': value.balanceDueAt === undefined ? undefined : (value.balanceDueAt === null ? null : value.balanceDueAt.toISOString()),
    'createdAt': (value.createdAt.toISOString()),
  };
}

