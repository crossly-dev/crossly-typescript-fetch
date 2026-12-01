import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketEstimatesAccuracyItem {
  method: string;
  categorySlug: string;
  liquidityBucket: string;
  n: number;
  fsd?: number | null;
  bias?: number | null;
  shown: boolean;
  computedAt: string;
}

export function ListVaultMarketEstimatesAccuracyItemFromJSON(json: any): ListVaultMarketEstimatesAccuracyItem {
  return ListVaultMarketEstimatesAccuracyItemFromJSONTyped(json, false);
}

export function ListVaultMarketEstimatesAccuracyItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketEstimatesAccuracyItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'method': json['method'],
    'categorySlug': json['categorySlug'],
    'liquidityBucket': json['liquidityBucket'],
    'n': json['n'],
    'fsd': !exists(json, 'fsd') ? undefined : json['fsd'],
    'bias': !exists(json, 'bias') ? undefined : json['bias'],
    'shown': json['shown'],
    'computedAt': json['computedAt'],
  };
}

export function ListVaultMarketEstimatesAccuracyItemToJSON(value?: ListVaultMarketEstimatesAccuracyItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'method': value.method,
    'categorySlug': value.categorySlug,
    'liquidityBucket': value.liquidityBucket,
    'n': value.n,
    'fsd': value.fsd,
    'bias': value.bias,
    'shown': value.shown,
    'computedAt': value.computedAt,
  };
}

