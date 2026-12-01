import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticInventoryResponseDataAgingBuckets,
  GetAnalyticInventoryResponseDataAgingBucketsFromJSON,
  GetAnalyticInventoryResponseDataAgingBucketsFromJSONTyped,
  GetAnalyticInventoryResponseDataAgingBucketsToJSON,
} from './GetAnalyticInventoryResponseDataAgingBuckets.ts';
import {
  GetAnalyticInventoryResponseDataAgingTotals,
  GetAnalyticInventoryResponseDataAgingTotalsFromJSON,
  GetAnalyticInventoryResponseDataAgingTotalsFromJSONTyped,
  GetAnalyticInventoryResponseDataAgingTotalsToJSON,
} from './GetAnalyticInventoryResponseDataAgingTotals.ts';

export interface GetAnalyticInventoryResponseDataAging {
  buckets: Array<GetAnalyticInventoryResponseDataAgingBuckets>;
  totals: GetAnalyticInventoryResponseDataAgingTotals;
  over90CostCents: number;
  over90ListedValueCents: number;
  attentionCostCents: number;
  sizeBy: GetAnalyticInventoryResponseDataAgingSizeByEnum;
}

export enum GetAnalyticInventoryResponseDataAgingSizeByEnum {
  valueOption = 'value',
  units = 'units',
  cost = 'cost'
}

export function GetAnalyticInventoryResponseDataAgingFromJSON(json: any): GetAnalyticInventoryResponseDataAging {
  return GetAnalyticInventoryResponseDataAgingFromJSONTyped(json, false);
}

export function GetAnalyticInventoryResponseDataAgingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticInventoryResponseDataAging {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'buckets': ((json['buckets'] as Array<any>).map(GetAnalyticInventoryResponseDataAgingBucketsFromJSON)),
    'totals': GetAnalyticInventoryResponseDataAgingTotalsFromJSON(json['totals']),
    'over90CostCents': json['over90CostCents'],
    'over90ListedValueCents': json['over90ListedValueCents'],
    'attentionCostCents': json['attentionCostCents'],
    'sizeBy': json['sizeBy'],
  };
}

export function GetAnalyticInventoryResponseDataAgingToJSON(value?: GetAnalyticInventoryResponseDataAging | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'buckets': ((value.buckets as Array<any>).map(GetAnalyticInventoryResponseDataAgingBucketsToJSON)),
    'totals': GetAnalyticInventoryResponseDataAgingTotalsToJSON(value.totals),
    'over90CostCents': value.over90CostCents,
    'over90ListedValueCents': value.over90ListedValueCents,
    'attentionCostCents': value.attentionCostCents,
    'sizeBy': value.sizeBy,
  };
}

