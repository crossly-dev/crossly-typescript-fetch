import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticMarketplaceByPlatformResponseDataRowMetrics,
  GetAnalyticMarketplaceByPlatformResponseDataRowMetricsFromJSON,
  GetAnalyticMarketplaceByPlatformResponseDataRowMetricsFromJSONTyped,
  GetAnalyticMarketplaceByPlatformResponseDataRowMetricsToJSON,
} from './GetAnalyticMarketplaceByPlatformResponseDataRowMetrics.ts';

export interface GetAnalyticMarketplaceByPlatformResponseDataRow {
  platform: string;
  connected: boolean;
  activeListings: number;
  staleListings: number;
  feesCents: number;
  metrics: GetAnalyticMarketplaceByPlatformResponseDataRowMetrics;
  viewsSemantics: GetAnalyticMarketplaceByPlatformResponseDataRowViewsSemanticsEnum;
}

export enum GetAnalyticMarketplaceByPlatformResponseDataRowViewsSemanticsEnum {
  None = 'none',
  Lifetime = 'lifetime',
  Rolling7d = 'rolling7d',
  Rolling30d = 'rolling30d',
  Clicks = 'clicks'
}

export function GetAnalyticMarketplaceByPlatformResponseDataRowFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponseDataRow {
  return GetAnalyticMarketplaceByPlatformResponseDataRowFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceByPlatformResponseDataRowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponseDataRow {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'connected': json['connected'],
    'activeListings': json['activeListings'],
    'staleListings': json['staleListings'],
    'feesCents': json['feesCents'],
    'metrics': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsFromJSON(json['metrics']),
    'viewsSemantics': json['viewsSemantics'],
  };
}

export function GetAnalyticMarketplaceByPlatformResponseDataRowToJSON(value?: GetAnalyticMarketplaceByPlatformResponseDataRow | null): any {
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
    'metrics': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsToJSON(value.metrics),
    'viewsSemantics': value.viewsSemantics,
  };
}

