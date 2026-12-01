import { exists, mapValues } from '../../runtime.ts';
export interface ListRestockOrdersItem {
  id: string;
  storeId?: string | null;
  supplierName: string;
  supplierUserId?: string | null;
  reference?: string | null;
  status: ListRestockOrdersItemStatusEnum;
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  fundingDrawId?: string | null;
  note?: string | null;
  expectedAt?: string | null;
  lineCount: number;
  unitsOrdered: number;
  unitsReceived: number;
  orderedAt?: string | null;
  receivedAt?: string | null;
  closedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export enum ListRestockOrdersItemStatusEnum {
  Draft = 'draft',
  Closed = 'closed',
  Received = 'received',
  Ordered = 'ordered'
}

export function ListRestockOrdersItemFromJSON(json: any): ListRestockOrdersItem {
  return ListRestockOrdersItemFromJSONTyped(json, false);
}

export function ListRestockOrdersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRestockOrdersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'storeId': !exists(json, 'storeId') ? undefined : json['storeId'],
    'supplierName': json['supplierName'],
    'supplierUserId': !exists(json, 'supplierUserId') ? undefined : json['supplierUserId'],
    'reference': !exists(json, 'reference') ? undefined : json['reference'],
    'status': json['status'],
    'subtotalCents': json['subtotalCents'],
    'shippingCents': json['shippingCents'],
    'totalCents': json['totalCents'],
    'fundingDrawId': !exists(json, 'fundingDrawId') ? undefined : json['fundingDrawId'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'expectedAt': !exists(json, 'expectedAt') ? undefined : json['expectedAt'],
    'lineCount': json['lineCount'],
    'unitsOrdered': json['unitsOrdered'],
    'unitsReceived': json['unitsReceived'],
    'orderedAt': !exists(json, 'orderedAt') ? undefined : json['orderedAt'],
    'receivedAt': !exists(json, 'receivedAt') ? undefined : json['receivedAt'],
    'closedAt': !exists(json, 'closedAt') ? undefined : json['closedAt'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListRestockOrdersItemToJSON(value?: ListRestockOrdersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'storeId': value.storeId,
    'supplierName': value.supplierName,
    'supplierUserId': value.supplierUserId,
    'reference': value.reference,
    'status': value.status,
    'subtotalCents': value.subtotalCents,
    'shippingCents': value.shippingCents,
    'totalCents': value.totalCents,
    'fundingDrawId': value.fundingDrawId,
    'note': value.note,
    'expectedAt': value.expectedAt,
    'lineCount': value.lineCount,
    'unitsOrdered': value.unitsOrdered,
    'unitsReceived': value.unitsReceived,
    'orderedAt': value.orderedAt,
    'receivedAt': value.receivedAt,
    'closedAt': value.closedAt,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

