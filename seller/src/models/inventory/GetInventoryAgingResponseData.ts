import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticInventoryResponseDataWorst,
  GetAnalyticInventoryResponseDataWorstFromJSON,
  GetAnalyticInventoryResponseDataWorstFromJSONTyped,
  GetAnalyticInventoryResponseDataWorstToJSON,
} from '../analytic/GetAnalyticInventoryResponseDataWorst.ts';
import {
  GetInventoryAgingResponseDataBuckets,
  GetInventoryAgingResponseDataBucketsFromJSON,
  GetInventoryAgingResponseDataBucketsFromJSONTyped,
  GetInventoryAgingResponseDataBucketsToJSON,
} from './GetInventoryAgingResponseDataBuckets.ts';

export interface GetInventoryAgingResponseData {
  buckets: Array<GetInventoryAgingResponseDataBuckets>;
  worst: Array<GetAnalyticInventoryResponseDataWorst>;
  /**
   * Cost of stock 30+ days listed or unlisted (30-90 + 90+ + unlisted): the same number as attentionCostCents.
   * Not "older than three months"; that is over90CostCents.
   */
  stuckCapitalCents: number;
  attentionCostCents: number;
  over90CostCents: number;
  over90ListedValueCents: number;
  totalItems: number;
  totalUnits: number;
  costKnownItems: number;
  costUnknownItems: number;
  listedValueCents: number;
  marketValueCents?: number | null;
  sizeBy: GetInventoryAgingResponseDataSizeByEnum;
}

export enum GetInventoryAgingResponseDataSizeByEnum {
  valueOption = 'value',
  units = 'units',
  cost = 'cost'
}

export function GetInventoryAgingResponseDataFromJSON(json: any): GetInventoryAgingResponseData {
  return GetInventoryAgingResponseDataFromJSONTyped(json, false);
}

export function GetInventoryAgingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryAgingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'buckets': ((json['buckets'] as Array<any>).map(GetInventoryAgingResponseDataBucketsFromJSON)),
    'worst': ((json['worst'] as Array<any>).map(GetAnalyticInventoryResponseDataWorstFromJSON)),
    'stuckCapitalCents': json['stuckCapitalCents'],
    'attentionCostCents': json['attentionCostCents'],
    'over90CostCents': json['over90CostCents'],
    'over90ListedValueCents': json['over90ListedValueCents'],
    'totalItems': json['totalItems'],
    'totalUnits': json['totalUnits'],
    'costKnownItems': json['costKnownItems'],
    'costUnknownItems': json['costUnknownItems'],
    'listedValueCents': json['listedValueCents'],
    'marketValueCents': !exists(json, 'marketValueCents') ? undefined : json['marketValueCents'],
    'sizeBy': json['sizeBy'],
  };
}

export function GetInventoryAgingResponseDataToJSON(value?: GetInventoryAgingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'buckets': ((value.buckets as Array<any>).map(GetInventoryAgingResponseDataBucketsToJSON)),
    'worst': ((value.worst as Array<any>).map(GetAnalyticInventoryResponseDataWorstToJSON)),
    'stuckCapitalCents': value.stuckCapitalCents,
    'attentionCostCents': value.attentionCostCents,
    'over90CostCents': value.over90CostCents,
    'over90ListedValueCents': value.over90ListedValueCents,
    'totalItems': value.totalItems,
    'totalUnits': value.totalUnits,
    'costKnownItems': value.costKnownItems,
    'costUnknownItems': value.costUnknownItems,
    'listedValueCents': value.listedValueCents,
    'marketValueCents': value.marketValueCents,
    'sizeBy': value.sizeBy,
  };
}

