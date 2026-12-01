import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerMonitorMatchesItem {
  listingSlug: string;
  triggerPriceCents: number;
  deliveredAt?: string | null;
  createdAt: string;
}

export function ListBuyerMonitorMatchesItemFromJSON(json: any): ListBuyerMonitorMatchesItem {
  return ListBuyerMonitorMatchesItemFromJSONTyped(json, false);
}

export function ListBuyerMonitorMatchesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerMonitorMatchesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingSlug': json['listingSlug'],
    'triggerPriceCents': json['triggerPriceCents'],
    'deliveredAt': !exists(json, 'deliveredAt') ? undefined : json['deliveredAt'],
    'createdAt': json['createdAt'],
  };
}

export function ListBuyerMonitorMatchesItemToJSON(value?: ListBuyerMonitorMatchesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingSlug': value.listingSlug,
    'triggerPriceCents': value.triggerPriceCents,
    'deliveredAt': value.deliveredAt,
    'createdAt': value.createdAt,
  };
}

