import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingTagRenameRequest,
  CreateListingTagRenameRequestFromJSON,
  CreateListingTagRenameRequestFromJSONTyped,
  CreateListingTagRenameRequestToJSON,
} from '../listing/CreateListingTagRenameRequest.ts';
import {
  GetProfileInsightResponseDataDaily,
  GetProfileInsightResponseDataDailyFromJSON,
  GetProfileInsightResponseDataDailyFromJSONTyped,
  GetProfileInsightResponseDataDailyToJSON,
} from './GetProfileInsightResponseDataDaily.ts';
import {
  GetProfileInsightResponseDataTopRefs,
  GetProfileInsightResponseDataTopRefsFromJSON,
  GetProfileInsightResponseDataTopRefsFromJSONTyped,
  GetProfileInsightResponseDataTopRefsToJSON,
} from './GetProfileInsightResponseDataTopRefs.ts';
import {
  GetProfileInsightResponseDataTotals,
  GetProfileInsightResponseDataTotalsFromJSON,
  GetProfileInsightResponseDataTotalsFromJSONTyped,
  GetProfileInsightResponseDataTotalsToJSON,
} from './GetProfileInsightResponseDataTotals.ts';
import {
  GetProfileInsightResponseDataUnfurlsBy,
  GetProfileInsightResponseDataUnfurlsByFromJSON,
  GetProfileInsightResponseDataUnfurlsByFromJSONTyped,
  GetProfileInsightResponseDataUnfurlsByToJSON,
} from './GetProfileInsightResponseDataUnfurlsBy.ts';

export interface GetProfileInsightResponseData {
  timeframe: GetProfileInsightResponseDataTimeframeEnum;
  range: CreateListingTagRenameRequest;
  totals: GetProfileInsightResponseDataTotals;
  /**
   * One point per day, oldest first.
   */
  daily: Array<GetProfileInsightResponseDataDaily>;
  /**
   * The cards and pages people shared or opened most.
   */
  topRefs: Array<GetProfileInsightResponseDataTopRefs>;
  /**
   * Where the unfurls came from.
   */
  unfurlsBy: Array<GetProfileInsightResponseDataUnfurlsBy>;
}

export enum GetProfileInsightResponseDataTimeframeEnum {
  _7d = '7d',
  _30d = '30d',
  _90d = '90d',
  _12mo = '12mo'
}

export function GetProfileInsightResponseDataFromJSON(json: any): GetProfileInsightResponseData {
  return GetProfileInsightResponseDataFromJSONTyped(json, false);
}

export function GetProfileInsightResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileInsightResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'timeframe': json['timeframe'],
    'range': CreateListingTagRenameRequestFromJSON(json['range']),
    'totals': GetProfileInsightResponseDataTotalsFromJSON(json['totals']),
    'daily': ((json['daily'] as Array<any>).map(GetProfileInsightResponseDataDailyFromJSON)),
    'topRefs': ((json['topRefs'] as Array<any>).map(GetProfileInsightResponseDataTopRefsFromJSON)),
    'unfurlsBy': ((json['unfurlsBy'] as Array<any>).map(GetProfileInsightResponseDataUnfurlsByFromJSON)),
  };
}

export function GetProfileInsightResponseDataToJSON(value?: GetProfileInsightResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'timeframe': value.timeframe,
    'range': CreateListingTagRenameRequestToJSON(value.range),
    'totals': GetProfileInsightResponseDataTotalsToJSON(value.totals),
    'daily': ((value.daily as Array<any>).map(GetProfileInsightResponseDataDailyToJSON)),
    'topRefs': ((value.topRefs as Array<any>).map(GetProfileInsightResponseDataTopRefsToJSON)),
    'unfurlsBy': ((value.unfurlsBy as Array<any>).map(GetProfileInsightResponseDataUnfurlsByToJSON)),
  };
}

