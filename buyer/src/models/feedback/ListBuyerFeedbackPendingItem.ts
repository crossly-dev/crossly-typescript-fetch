import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerFeedbackPendingItem {
  purchaseId: string;
  itemTitle: string;
  imageUrl?: string | null;
  deliveredAt?: string | null;
  shippedAt?: string | null;
  orderedAt?: string | null;
  sellerName?: string | null;
}

export function ListBuyerFeedbackPendingItemFromJSON(json: any): ListBuyerFeedbackPendingItem {
  return ListBuyerFeedbackPendingItemFromJSONTyped(json, false);
}

export function ListBuyerFeedbackPendingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerFeedbackPendingItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'purchaseId': json['purchaseId'],
    'itemTitle': json['itemTitle'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'deliveredAt': !exists(json, 'deliveredAt') ? undefined : json['deliveredAt'],
    'shippedAt': !exists(json, 'shippedAt') ? undefined : json['shippedAt'],
    'orderedAt': !exists(json, 'orderedAt') ? undefined : json['orderedAt'],
    'sellerName': !exists(json, 'sellerName') ? undefined : json['sellerName'],
  };
}

export function ListBuyerFeedbackPendingItemToJSON(value?: ListBuyerFeedbackPendingItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'purchaseId': value.purchaseId,
    'itemTitle': value.itemTitle,
    'imageUrl': value.imageUrl,
    'deliveredAt': value.deliveredAt,
    'shippedAt': value.shippedAt,
    'orderedAt': value.orderedAt,
    'sellerName': value.sellerName,
  };
}

