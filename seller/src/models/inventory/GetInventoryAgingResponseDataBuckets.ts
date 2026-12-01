import { exists, mapValues } from '../../runtime.ts';
export interface GetInventoryAgingResponseDataBuckets {
  bucket: GetInventoryAgingResponseDataBucketsBucketEnum;
  itemCount: number;
  unitCount: number;
  /**
   * Old name for listedValueCents.
   */
  retailCents: number;
  recommendation: string;
  key: GetInventoryAgingResponseDataBucketsKeyEnum;
  items: number;
  units: number;
  /**
   * Σ unit cost × units over the items whose cost is known.
   */
  costCents: number;
  costKnownItems: number;
  costUnknownItems: number;
  /**
   * Σ ask × units; items with no ask add nothing.
   */
  listedValueCents: number;
  /**
   * Σ market × units over the marked items; null when none in the bucket are marked.
   */
  marketValueCents?: number | null;
}

export enum GetInventoryAgingResponseDataBucketsBucketEnum {
  Unlisted = 'unlisted',
  _90 = '90+',
  _07 = '0-7',
  _730 = '7-30',
  _3090 = '30-90'
}/**
*/
export enum GetInventoryAgingResponseDataBucketsKeyEnum {
  Unlisted = 'unlisted',
  Lt7 = 'lt7',
  D730 = 'd7_30',
  D3090 = 'd30_90',
  Gt90 = 'gt90'
}

export function GetInventoryAgingResponseDataBucketsFromJSON(json: any): GetInventoryAgingResponseDataBuckets {
  return GetInventoryAgingResponseDataBucketsFromJSONTyped(json, false);
}

export function GetInventoryAgingResponseDataBucketsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryAgingResponseDataBuckets {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bucket': json['bucket'],
    'itemCount': json['itemCount'],
    'unitCount': json['unitCount'],
    'retailCents': json['retailCents'],
    'recommendation': json['recommendation'],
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

export function GetInventoryAgingResponseDataBucketsToJSON(value?: GetInventoryAgingResponseDataBuckets | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bucket': value.bucket,
    'itemCount': value.itemCount,
    'unitCount': value.unitCount,
    'retailCents': value.retailCents,
    'recommendation': value.recommendation,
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

