import { exists, mapValues } from '../../runtime.ts';
export interface ListActionLogItemDetailSubject {
  title: string;
  thumbUrl?: string | null;
  listingId?: string | null;
  inventoryItemId?: string | null;
  orderId?: string | null;
  saleId?: string | null;
}

export function ListActionLogItemDetailSubjectFromJSON(json: any): ListActionLogItemDetailSubject {
  return ListActionLogItemDetailSubjectFromJSONTyped(json, false);
}

export function ListActionLogItemDetailSubjectFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemDetailSubject {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'thumbUrl': !exists(json, 'thumbUrl') ? undefined : json['thumbUrl'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'saleId': !exists(json, 'saleId') ? undefined : json['saleId'],
  };
}

export function ListActionLogItemDetailSubjectToJSON(value?: ListActionLogItemDetailSubject | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'thumbUrl': value.thumbUrl,
    'listingId': value.listingId,
    'inventoryItemId': value.inventoryItemId,
    'orderId': value.orderId,
    'saleId': value.saleId,
  };
}

