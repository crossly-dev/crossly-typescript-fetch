import { exists, mapValues } from '../../runtime.ts';
export interface GetStorefrontConsignmentNeedsYouResponseDataDue {
  itemId: string;
  title: string;
  image?: string | null;
  consignorId: string;
  consignorName: string;
  dueAt: string;
  daysOver: number;
  unsoldAction: GetStorefrontConsignmentNeedsYouResponseDataDueUnsoldActionEnum;
  minPriceCents?: number | null;
}

export enum GetStorefrontConsignmentNeedsYouResponseDataDueUnsoldActionEnum {
  Reduce = 'reduce',
  Return = 'return',
  Buyout = 'buyout',
  Donate = 'donate'
}

export function GetStorefrontConsignmentNeedsYouResponseDataDueFromJSON(json: any): GetStorefrontConsignmentNeedsYouResponseDataDue {
  return GetStorefrontConsignmentNeedsYouResponseDataDueFromJSONTyped(json, false);
}

export function GetStorefrontConsignmentNeedsYouResponseDataDueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentNeedsYouResponseDataDue {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemId': json['itemId'],
    'title': json['title'],
    'image': !exists(json, 'image') ? undefined : json['image'],
    'consignorId': json['consignorId'],
    'consignorName': json['consignorName'],
    'dueAt': json['dueAt'],
    'daysOver': json['daysOver'],
    'unsoldAction': json['unsoldAction'],
    'minPriceCents': !exists(json, 'minPriceCents') ? undefined : json['minPriceCents'],
  };
}

export function GetStorefrontConsignmentNeedsYouResponseDataDueToJSON(value?: GetStorefrontConsignmentNeedsYouResponseDataDue | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemId': value.itemId,
    'title': value.title,
    'image': value.image,
    'consignorId': value.consignorId,
    'consignorName': value.consignorName,
    'dueAt': value.dueAt,
    'daysOver': value.daysOver,
    'unsoldAction': value.unsoldAction,
    'minPriceCents': value.minPriceCents,
  };
}

