import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketHealthResponseItems {
  bookKey: string;
  title: string;
  imageUrl?: string | null;
  category: string;
  grade: string;
  units: number;
  markCents?: number | null;
  quality: GetVaultMarketHealthResponseItemsQualityEnum;
  tier: GetVaultMarketHealthResponseItemsTierEnum;
  valueCents: number;
}

export enum GetVaultMarketHealthResponseItemsQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}/**
*/
export enum GetVaultMarketHealthResponseItemsTierEnum {
  C = 'C',
  A = 'A',
  B = 'B',
  D = 'D',
  Unclassified = 'unclassified'
}

export function GetVaultMarketHealthResponseItemsFromJSON(json: any): GetVaultMarketHealthResponseItems {
  return GetVaultMarketHealthResponseItemsFromJSONTyped(json, false);
}

export function GetVaultMarketHealthResponseItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHealthResponseItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'category': json['category'],
    'grade': json['grade'],
    'units': json['units'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'quality': json['quality'],
    'tier': json['tier'],
    'valueCents': json['valueCents'],
  };
}

export function GetVaultMarketHealthResponseItemsToJSON(value?: GetVaultMarketHealthResponseItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'category': value.category,
    'grade': value.grade,
    'units': value.units,
    'markCents': value.markCents,
    'quality': value.quality,
    'tier': value.tier,
    'valueCents': value.valueCents,
  };
}

