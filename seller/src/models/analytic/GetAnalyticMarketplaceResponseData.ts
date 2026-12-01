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
  GetAnalyticMarketplaceResponseDataHeadToHead,
  GetAnalyticMarketplaceResponseDataHeadToHeadFromJSON,
  GetAnalyticMarketplaceResponseDataHeadToHeadFromJSONTyped,
  GetAnalyticMarketplaceResponseDataHeadToHeadToJSON,
} from './GetAnalyticMarketplaceResponseDataHeadToHead.ts';
import {
  GetAnalyticMarketplaceResponseDataInsights,
  GetAnalyticMarketplaceResponseDataInsightsFromJSON,
  GetAnalyticMarketplaceResponseDataInsightsFromJSONTyped,
  GetAnalyticMarketplaceResponseDataInsightsToJSON,
} from './GetAnalyticMarketplaceResponseDataInsights.ts';
import {
  GetAnalyticMarketplaceResponseDataReturnReasons,
  GetAnalyticMarketplaceResponseDataReturnReasonsFromJSON,
  GetAnalyticMarketplaceResponseDataReturnReasonsFromJSONTyped,
  GetAnalyticMarketplaceResponseDataReturnReasonsToJSON,
} from './GetAnalyticMarketplaceResponseDataReturnReasons.ts';
import {
  GetAnalyticMarketplaceResponseDataRows,
  GetAnalyticMarketplaceResponseDataRowsFromJSON,
  GetAnalyticMarketplaceResponseDataRowsFromJSONTyped,
  GetAnalyticMarketplaceResponseDataRowsToJSON,
} from './GetAnalyticMarketplaceResponseDataRows.ts';

export interface GetAnalyticMarketplaceResponseData {
  period: GetAnalyticInventoryResponseDataPeriod;
  rows: Array<GetAnalyticMarketplaceResponseDataRows>;
  headToHead?: GetAnalyticMarketplaceResponseDataHeadToHead | null;
  health: GetAnalyticInventoryResponseDataHealth;
  insights: Array<GetAnalyticMarketplaceResponseDataInsights>;
  /**
   * Why things came back: the period's returns (returns_records by requested_at, the same rows the returnRate
   * reads) grouped by their order's platform, the sold listing's main category and the return's reason, most
   * returns first (top 50). A marketplace-reported return carries the platform's reason in words
   * (api-orders returns/platform-return.ts); a return with none is `reason: null`.
   */
  returnReasons: Array<GetAnalyticMarketplaceResponseDataReturnReasons>;
}

export function GetAnalyticMarketplaceResponseDataFromJSON(json: any): GetAnalyticMarketplaceResponseData {
  return GetAnalyticMarketplaceResponseDataFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'period': GetAnalyticInventoryResponseDataPeriodFromJSON(json['period']),
    'rows': ((json['rows'] as Array<any>).map(GetAnalyticMarketplaceResponseDataRowsFromJSON)),
    'headToHead': !exists(json, 'headToHead') ? undefined : GetAnalyticMarketplaceResponseDataHeadToHeadFromJSON(json['headToHead']),
    'health': GetAnalyticInventoryResponseDataHealthFromJSON(json['health']),
    'insights': ((json['insights'] as Array<any>).map(GetAnalyticMarketplaceResponseDataInsightsFromJSON)),
    'returnReasons': ((json['returnReasons'] as Array<any>).map(GetAnalyticMarketplaceResponseDataReturnReasonsFromJSON)),
  };
}

export function GetAnalyticMarketplaceResponseDataToJSON(value?: GetAnalyticMarketplaceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'period': GetAnalyticInventoryResponseDataPeriodToJSON(value.period),
    'rows': ((value.rows as Array<any>).map(GetAnalyticMarketplaceResponseDataRowsToJSON)),
    'headToHead': GetAnalyticMarketplaceResponseDataHeadToHeadToJSON(value.headToHead),
    'health': GetAnalyticInventoryResponseDataHealthToJSON(value.health),
    'insights': ((value.insights as Array<any>).map(GetAnalyticMarketplaceResponseDataInsightsToJSON)),
    'returnReasons': ((value.returnReasons as Array<any>).map(GetAnalyticMarketplaceResponseDataReturnReasonsToJSON)),
  };
}

