import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPressResponseIndexes {
  slug: string;
  name: string;
  kind: GetVaultMarketPressResponseIndexesKindEnum;
  weighting: GetVaultMarketPressResponseIndexesWeightingEnum;
  inceptionDay?: string | null;
  level?: number | null;
  asOf?: string | null;
  quality: GetVaultMarketPressResponseIndexesQualityEnum;
  n: number;
  insufficient: boolean;
  url: string;
  csv: string;
  citeAs: string;
}

export enum GetVaultMarketPressResponseIndexesKindEnum {
  Custom = 'custom',
  Brand = 'brand',
  Category = 'category',
  Segment = 'segment',
  Curated = 'curated',
  Composite = 'composite'
}/**
*/
export enum GetVaultMarketPressResponseIndexesWeightingEnum {
  Mark = 'mark',
  Equal = 'equal',
  VaultCap = 'vault_cap',
  Turnover = 'turnover'
}/**
*/
export enum GetVaultMarketPressResponseIndexesQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketPressResponseIndexesFromJSON(json: any): GetVaultMarketPressResponseIndexes {
  return GetVaultMarketPressResponseIndexesFromJSONTyped(json, false);
}

export function GetVaultMarketPressResponseIndexesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPressResponseIndexes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'name': json['name'],
    'kind': json['kind'],
    'weighting': json['weighting'],
    'inceptionDay': !exists(json, 'inceptionDay') ? undefined : json['inceptionDay'],
    'level': !exists(json, 'level') ? undefined : json['level'],
    'asOf': !exists(json, 'asOf') ? undefined : json['asOf'],
    'quality': json['quality'],
    'n': json['n'],
    'insufficient': json['insufficient'],
    'url': json['url'],
    'csv': json['csv'],
    'citeAs': json['citeAs'],
  };
}

export function GetVaultMarketPressResponseIndexesToJSON(value?: GetVaultMarketPressResponseIndexes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'name': value.name,
    'kind': value.kind,
    'weighting': value.weighting,
    'inceptionDay': value.inceptionDay,
    'level': value.level,
    'asOf': value.asOf,
    'quality': value.quality,
    'n': value.n,
    'insufficient': value.insufficient,
    'url': value.url,
    'csv': value.csv,
    'citeAs': value.citeAs,
  };
}

