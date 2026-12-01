import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketIndexFeedSettlementResponseSeries,
  GetVaultMarketIndexFeedSettlementResponseSeriesFromJSON,
  GetVaultMarketIndexFeedSettlementResponseSeriesFromJSONTyped,
  GetVaultMarketIndexFeedSettlementResponseSeriesToJSON,
} from './GetVaultMarketIndexFeedSettlementResponseSeries.ts';
import {
  NameSlug,
  NameSlugFromJSON,
  NameSlugFromJSONTyped,
  NameSlugToJSON,
} from '../common/NameSlug.ts';

export interface GetVaultMarketIndexFeedSettlementResponse {
  index: NameSlug;
  method: string;
  series: Array<GetVaultMarketIndexFeedSettlementResponseSeries>;
}

export function GetVaultMarketIndexFeedSettlementResponseFromJSON(json: any): GetVaultMarketIndexFeedSettlementResponse {
  return GetVaultMarketIndexFeedSettlementResponseFromJSONTyped(json, false);
}

export function GetVaultMarketIndexFeedSettlementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexFeedSettlementResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'index': NameSlugFromJSON(json['index']),
    'method': json['method'],
    'series': ((json['series'] as Array<any>).map(GetVaultMarketIndexFeedSettlementResponseSeriesFromJSON)),
  };
}

export function GetVaultMarketIndexFeedSettlementResponseToJSON(value?: GetVaultMarketIndexFeedSettlementResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'index': NameSlugToJSON(value.index),
    'method': value.method,
    'series': ((value.series as Array<any>).map(GetVaultMarketIndexFeedSettlementResponseSeriesToJSON)),
  };
}

