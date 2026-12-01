import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticInventoryResponseDataAgingBuckets {
  key: GetAnalyticInventoryResponseDataAgingBucketsKeyEnum;
  items: number;
  units: number;
  costCents: number;
  costKnownItems: number;
  costUnknownItems: number;
  listedValueCents: number;
  marketValueCents?: number | null;
}

export enum GetAnalyticInventoryResponseDataAgingBucketsKeyEnum {
  Unlisted = 'unlisted',
  Lt7 = 'lt7',
  D730 = 'd7_30',
  D3090 = 'd30_90',
  Gt90 = 'gt90'
}

export function GetAnalyticInventoryResponseDataAgingBucketsFromJSON(json: any): GetAnalyticInventoryResponseDataAgingBuckets {
  return GetAnalyticInventoryResponseDataAgingBucketsFromJSONTyped(json, false);
}

export function GetAnalyticInventoryResponseDataAgingBucketsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticInventoryResponseDataAgingBuckets {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'items': json['items'],
    'units': json['units'],
    'costCents': json['costCents'],
    'costKnownItems': json['costKnownItems'],
    'costUnknownItems': json['costUnknownItems'],
    'listedValueCents': json['listedValueCents'],
    'marketValueCents': !exists(json, 'marketValueCents') ? undefined : json['marketValueCents'],
  };
}

export function GetAnalyticInventoryResponseDataAgingBucketsToJSON(value?: GetAnalyticInventoryResponseDataAgingBuckets | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'items': value.items,
    'units': value.units,
    'costCents': value.costCents,
    'costKnownItems': value.costKnownItems,
    'costUnknownItems': value.costUnknownItems,
    'listedValueCents': value.listedValueCents,
    'marketValueCents': value.marketValueCents,
  };
}

