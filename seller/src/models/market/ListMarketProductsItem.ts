import { exists, mapValues } from '../../runtime.ts';
export interface ListMarketProductsItem {
  id: string;
  name: string;
  brand?: string | null;
  model?: string | null;
  categorySlug: string;
  styleCode?: string | null;
  imageUrl?: string | null;
  lowestAskCentsFrom?: number | null;
  highestBidCents?: number | null;
  lastSaleCents?: number | null;
  tradesCount: number;
  gradedGradeKeys: Array<string>;
}

export function ListMarketProductsItemFromJSON(json: any): ListMarketProductsItem {
  return ListMarketProductsItemFromJSONTyped(json, false);
}

export function ListMarketProductsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketProductsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'model': !exists(json, 'model') ? undefined : json['model'],
    'categorySlug': json['categorySlug'],
    'styleCode': !exists(json, 'styleCode') ? undefined : json['styleCode'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'lowestAskCentsFrom': !exists(json, 'lowestAskCentsFrom') ? undefined : json['lowestAskCentsFrom'],
    'highestBidCents': !exists(json, 'highestBidCents') ? undefined : json['highestBidCents'],
    'lastSaleCents': !exists(json, 'lastSaleCents') ? undefined : json['lastSaleCents'],
    'tradesCount': json['tradesCount'],
    'gradedGradeKeys': json['gradedGradeKeys'],
  };
}

export function ListMarketProductsItemToJSON(value?: ListMarketProductsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'brand': value.brand,
    'model': value.model,
    'categorySlug': value.categorySlug,
    'styleCode': value.styleCode,
    'imageUrl': value.imageUrl,
    'lowestAskCentsFrom': value.lowestAskCentsFrom,
    'highestBidCents': value.highestBidCents,
    'lastSaleCents': value.lastSaleCents,
    'tradesCount': value.tradesCount,
    'gradedGradeKeys': value.gradedGradeKeys,
  };
}

