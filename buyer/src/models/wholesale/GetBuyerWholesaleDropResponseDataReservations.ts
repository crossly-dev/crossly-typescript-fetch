import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerWholesaleDropResponseDataReservations {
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
  status: GetBuyerWholesaleDropResponseDataReservationsStatusEnum;
  invoiceId?: string | null;
  invoiceNumber?: string | null;
  balanceDueAt?: Date | null;
  createdAt: Date;
}

export enum GetBuyerWholesaleDropResponseDataReservationsStatusEnum {
  Cancelled = 'cancelled',
  Failed = 'failed',
  Paid = 'paid',
  AwaitingRelease = 'awaiting_release',
  Invoiced = 'invoiced'
}

export function GetBuyerWholesaleDropResponseDataReservationsFromJSON(json: any): GetBuyerWholesaleDropResponseDataReservations {
  return GetBuyerWholesaleDropResponseDataReservationsFromJSONTyped(json, false);
}

export function GetBuyerWholesaleDropResponseDataReservationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleDropResponseDataReservations {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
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

export function GetBuyerWholesaleDropResponseDataReservationsToJSON(value?: GetBuyerWholesaleDropResponseDataReservations | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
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

