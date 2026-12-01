import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3CollectionInsightResponseDaily {
  day: string;
  transfers: number;
  mints: number;
  sales: number;
  volumeWei: string;
}

export function GetWeb3CollectionInsightResponseDailyFromJSON(json: any): GetWeb3CollectionInsightResponseDaily {
  return GetWeb3CollectionInsightResponseDailyFromJSONTyped(json, false);
}

export function GetWeb3CollectionInsightResponseDailyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionInsightResponseDaily {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'transfers': json['transfers'],
    'mints': json['mints'],
    'sales': json['sales'],
    'volumeWei': json['volumeWei'],
  };
}

export function GetWeb3CollectionInsightResponseDailyToJSON(value?: GetWeb3CollectionInsightResponseDaily | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'transfers': value.transfers,
    'mints': value.mints,
    'sales': value.sales,
    'volumeWei': value.volumeWei,
  };
}

