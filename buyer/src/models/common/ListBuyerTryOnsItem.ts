import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerTryOnsItem {
  id: string;
  listingId: string;
  resultUrl?: string | null;
  status: string;
  createdAt: string;
  listingTitle?: string | null;
}

export function ListBuyerTryOnsItemFromJSON(json: any): ListBuyerTryOnsItem {
  return ListBuyerTryOnsItemFromJSONTyped(json, false);
}

export function ListBuyerTryOnsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerTryOnsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'listingId': json['listingId'],
    'resultUrl': !exists(json, 'resultUrl') ? undefined : json['resultUrl'],
    'status': json['status'],
    'createdAt': json['createdAt'],
    'listingTitle': !exists(json, 'listingTitle') ? undefined : json['listingTitle'],
  };
}

export function ListBuyerTryOnsItemToJSON(value?: ListBuyerTryOnsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'listingId': value.listingId,
    'resultUrl': value.resultUrl,
    'status': value.status,
    'createdAt': value.createdAt,
    'listingTitle': value.listingTitle,
  };
}

