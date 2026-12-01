import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3CollectionInsightResponseStatsLastSale,
  GetWeb3CollectionInsightResponseStatsLastSaleFromJSON,
  GetWeb3CollectionInsightResponseStatsLastSaleFromJSONTyped,
  GetWeb3CollectionInsightResponseStatsLastSaleToJSON,
} from './GetWeb3CollectionInsightResponseStatsLastSale.ts';

export interface GetWeb3CollectionInsightResponseStats {
  sales30d: number;
  volume30dWei: string;
  avgSale30dWei?: string | null;
  lastSale?: GetWeb3CollectionInsightResponseStatsLastSale | null;
}

export function GetWeb3CollectionInsightResponseStatsFromJSON(json: any): GetWeb3CollectionInsightResponseStats {
  return GetWeb3CollectionInsightResponseStatsFromJSONTyped(json, false);
}

export function GetWeb3CollectionInsightResponseStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionInsightResponseStats {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sales30d': json['sales30d'],
    'volume30dWei': json['volume30dWei'],
    'avgSale30dWei': !exists(json, 'avgSale30dWei') ? undefined : json['avgSale30dWei'],
    'lastSale': !exists(json, 'lastSale') ? undefined : GetWeb3CollectionInsightResponseStatsLastSaleFromJSON(json['lastSale']),
  };
}

export function GetWeb3CollectionInsightResponseStatsToJSON(value?: GetWeb3CollectionInsightResponseStats | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sales30d': value.sales30d,
    'volume30dWei': value.volume30dWei,
    'avgSale30dWei': value.avgSale30dWei,
    'lastSale': GetWeb3CollectionInsightResponseStatsLastSaleToJSON(value.lastSale),
  };
}

