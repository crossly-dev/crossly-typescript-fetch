import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticInventoryResponseDataHealth,
  GetAnalyticInventoryResponseDataHealthFromJSON,
  GetAnalyticInventoryResponseDataHealthFromJSONTyped,
  GetAnalyticInventoryResponseDataHealthToJSON,
} from './GetAnalyticInventoryResponseDataHealth.ts';
import {
  GetAnalyticInventoryResponseDataPeriod,
  GetAnalyticInventoryResponseDataPeriodFromJSON,
  GetAnalyticInventoryResponseDataPeriodFromJSONTyped,
  GetAnalyticInventoryResponseDataPeriodToJSON,
} from './GetAnalyticInventoryResponseDataPeriod.ts';
import {
  GetAnalyticMarketplaceResponseDataInsights,
  GetAnalyticMarketplaceResponseDataInsightsFromJSON,
  GetAnalyticMarketplaceResponseDataInsightsFromJSONTyped,
  GetAnalyticMarketplaceResponseDataInsightsToJSON,
} from './GetAnalyticMarketplaceResponseDataInsights.ts';
import {
  GetAnalyticSegmentResponseDataOther,
  GetAnalyticSegmentResponseDataOtherFromJSON,
  GetAnalyticSegmentResponseDataOtherFromJSONTyped,
  GetAnalyticSegmentResponseDataOtherToJSON,
} from './GetAnalyticSegmentResponseDataOther.ts';
import {
  GetAnalyticSegmentResponseDataRows,
  GetAnalyticSegmentResponseDataRowsFromJSON,
  GetAnalyticSegmentResponseDataRowsFromJSONTyped,
  GetAnalyticSegmentResponseDataRowsToJSON,
} from './GetAnalyticSegmentResponseDataRows.ts';

export interface GetAnalyticSegmentResponseData {
  period: GetAnalyticInventoryResponseDataPeriod;
  dim: GetAnalyticSegmentResponseDataDimEnum;
  rows: Array<GetAnalyticSegmentResponseDataRows>;
  other?: GetAnalyticSegmentResponseDataOther | null;
  health: GetAnalyticInventoryResponseDataHealth;
  insights: Array<GetAnalyticMarketplaceResponseDataInsights>;
}

export enum GetAnalyticSegmentResponseDataDimEnum {
  Brand = 'brand',
  Label = 'label',
  Category = 'category',
  Source = 'source',
  Condition = 'condition',
  Size = 'size',
  Department = 'department',
  Subcategory = 'subcategory',
  PriceBand = 'priceBand',
  AgeBand = 'ageBand',
  Tag = 'tag',
  BuyerRegion = 'buyer_region'
}

export function GetAnalyticSegmentResponseDataFromJSON(json: any): GetAnalyticSegmentResponseData {
  return GetAnalyticSegmentResponseDataFromJSONTyped(json, false);
}

export function GetAnalyticSegmentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticSegmentResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'period': GetAnalyticInventoryResponseDataPeriodFromJSON(json['period']),
    'dim': json['dim'],
    'rows': ((json['rows'] as Array<any>).map(GetAnalyticSegmentResponseDataRowsFromJSON)),
    'other': !exists(json, 'other') ? undefined : GetAnalyticSegmentResponseDataOtherFromJSON(json['other']),
    'health': GetAnalyticInventoryResponseDataHealthFromJSON(json['health']),
    'insights': ((json['insights'] as Array<any>).map(GetAnalyticMarketplaceResponseDataInsightsFromJSON)),
  };
}

export function GetAnalyticSegmentResponseDataToJSON(value?: GetAnalyticSegmentResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'period': GetAnalyticInventoryResponseDataPeriodToJSON(value.period),
    'dim': value.dim,
    'rows': ((value.rows as Array<any>).map(GetAnalyticSegmentResponseDataRowsToJSON)),
    'other': GetAnalyticSegmentResponseDataOtherToJSON(value.other),
    'health': GetAnalyticInventoryResponseDataHealthToJSON(value.health),
    'insights': ((value.insights as Array<any>).map(GetAnalyticMarketplaceResponseDataInsightsToJSON)),
  };
}

