import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticInventoryResponseDataWorst {
  inventoryItemId: string;
  listingId?: string | null;
  title: string;
  imageUrl?: string | null;
  daysListed?: number | null;
  costCents?: number | null;
  listedPriceCents?: number | null;
  views?: number | null;
  favorites?: number | null;
  bucket: GetAnalyticInventoryResponseDataWorstBucketEnum;
}

export enum GetAnalyticInventoryResponseDataWorstBucketEnum {
  Unlisted = 'unlisted',
  Lt7 = 'lt7',
  D730 = 'd7_30',
  D3090 = 'd30_90',
  Gt90 = 'gt90'
}

export function GetAnalyticInventoryResponseDataWorstFromJSON(json: any): GetAnalyticInventoryResponseDataWorst {
  return GetAnalyticInventoryResponseDataWorstFromJSONTyped(json, false);
}

export function GetAnalyticInventoryResponseDataWorstFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticInventoryResponseDataWorst {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventoryItemId': json['inventoryItemId'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'daysListed': !exists(json, 'daysListed') ? undefined : json['daysListed'],
    'costCents': !exists(json, 'costCents') ? undefined : json['costCents'],
    'listedPriceCents': !exists(json, 'listedPriceCents') ? undefined : json['listedPriceCents'],
    'views': !exists(json, 'views') ? undefined : json['views'],
    'favorites': !exists(json, 'favorites') ? undefined : json['favorites'],
    'bucket': json['bucket'],
  };
}

export function GetAnalyticInventoryResponseDataWorstToJSON(value?: GetAnalyticInventoryResponseDataWorst | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inventoryItemId': value.inventoryItemId,
    'listingId': value.listingId,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'daysListed': value.daysListed,
    'costCents': value.costCents,
    'listedPriceCents': value.listedPriceCents,
    'views': value.views,
    'favorites': value.favorites,
    'bucket': value.bucket,
  };
}

