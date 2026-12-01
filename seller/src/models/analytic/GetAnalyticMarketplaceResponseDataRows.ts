import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticMarketplaceResponseDataRowsMetrics,
  GetAnalyticMarketplaceResponseDataRowsMetricsFromJSON,
  GetAnalyticMarketplaceResponseDataRowsMetricsFromJSONTyped,
  GetAnalyticMarketplaceResponseDataRowsMetricsToJSON,
} from './GetAnalyticMarketplaceResponseDataRowsMetrics.ts';

export interface GetAnalyticMarketplaceResponseDataRows {
  platform: string;
  connected: boolean;
  activeListings: number;
  staleListings: number;
  feesCents: number;
  metrics: GetAnalyticMarketplaceResponseDataRowsMetrics;
  viewsSemantics: GetAnalyticMarketplaceResponseDataRowsViewsSemanticsEnum;
}

export enum GetAnalyticMarketplaceResponseDataRowsViewsSemanticsEnum {
  None = 'none',
  Lifetime = 'lifetime',
  Rolling7d = 'rolling7d',
  Rolling30d = 'rolling30d',
  Clicks = 'clicks'
}

export function GetAnalyticMarketplaceResponseDataRowsFromJSON(json: any): GetAnalyticMarketplaceResponseDataRows {
  return GetAnalyticMarketplaceResponseDataRowsFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceResponseDataRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceResponseDataRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'connected': json['connected'],
    'activeListings': json['activeListings'],
    'staleListings': json['staleListings'],
    'feesCents': json['feesCents'],
    'metrics': GetAnalyticMarketplaceResponseDataRowsMetricsFromJSON(json['metrics']),
    'viewsSemantics': json['viewsSemantics'],
  };
}

export function GetAnalyticMarketplaceResponseDataRowsToJSON(value?: GetAnalyticMarketplaceResponseDataRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'connected': value.connected,
    'activeListings': value.activeListings,
    'staleListings': value.staleListings,
    'feesCents': value.feesCents,
    'metrics': GetAnalyticMarketplaceResponseDataRowsMetricsToJSON(value.metrics),
    'viewsSemantics': value.viewsSemantics,
  };
}

