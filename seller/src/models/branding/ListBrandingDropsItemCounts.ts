import { exists, mapValues } from '../../runtime.ts';
export interface ListBrandingDropsItemCounts {
  entries: number;
  holding: number;
  sold: number;
  buyers: number;
}

export function ListBrandingDropsItemCountsFromJSON(json: any): ListBrandingDropsItemCounts {
  return ListBrandingDropsItemCountsFromJSONTyped(json, false);
}

export function ListBrandingDropsItemCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemCounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'entries': json['entries'],
    'holding': json['holding'],
    'sold': json['sold'],
    'buyers': json['buyers'],
  };
}

export function ListBrandingDropsItemCountsToJSON(value?: ListBrandingDropsItemCounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'entries': value.entries,
    'holding': value.holding,
    'sold': value.sold,
    'buyers': value.buyers,
  };
}

