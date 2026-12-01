import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3CollectionHistoryItem {
  day: string;
  floorWei?: string | null;
  sales: number;
  volumeWei: string;
  owners?: number | null;
  listed: number;
}

export function ListWeb3CollectionHistoryItemFromJSON(json: any): ListWeb3CollectionHistoryItem {
  return ListWeb3CollectionHistoryItemFromJSONTyped(json, false);
}

export function ListWeb3CollectionHistoryItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3CollectionHistoryItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'floorWei': !exists(json, 'floorWei') ? undefined : json['floorWei'],
    'sales': json['sales'],
    'volumeWei': json['volumeWei'],
    'owners': !exists(json, 'owners') ? undefined : json['owners'],
    'listed': json['listed'],
  };
}

export function ListWeb3CollectionHistoryItemToJSON(value?: ListWeb3CollectionHistoryItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'floorWei': value.floorWei,
    'sales': value.sales,
    'volumeWei': value.volumeWei,
    'owners': value.owners,
    'listed': value.listed,
  };
}

