import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3CollectionResponseStats {
  floorWei?: string | null;
  listed: number;
  volumeWei: string;
  sales: number;
  bestCollectionOfferWei?: string | null;
}

export function GetWeb3CollectionResponseStatsFromJSON(json: any): GetWeb3CollectionResponseStats {
  return GetWeb3CollectionResponseStatsFromJSONTyped(json, false);
}

export function GetWeb3CollectionResponseStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionResponseStats {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'floorWei': !exists(json, 'floorWei') ? undefined : json['floorWei'],
    'listed': json['listed'],
    'volumeWei': json['volumeWei'],
    'sales': json['sales'],
    'bestCollectionOfferWei': !exists(json, 'bestCollectionOfferWei') ? undefined : json['bestCollectionOfferWei'],
  };
}

export function GetWeb3CollectionResponseStatsToJSON(value?: GetWeb3CollectionResponseStats | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'floorWei': value.floorWei,
    'listed': value.listed,
    'volumeWei': value.volumeWei,
    'sales': value.sales,
    'bestCollectionOfferWei': value.bestCollectionOfferWei,
  };
}

