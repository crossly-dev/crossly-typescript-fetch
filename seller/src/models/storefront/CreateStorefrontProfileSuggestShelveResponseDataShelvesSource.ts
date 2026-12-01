import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontProfileSuggestShelveResponseDataShelvesSource {
  mode: CreateStorefrontProfileSuggestShelveResponseDataShelvesSourceModeEnum;
  /**
   * mode 'manual': platform_listing ids in order (max 200).
   */
  listingIds?: Array<string> | null;
  /**
   * mode 'tags': the listing tags (listings.tags) to match, case-insensitive.
   */
  tags?: Array<string> | null;
  tagMatch?: CreateStorefrontProfileSuggestShelveResponseDataShelvesSourceTagMatchEnum;
  /**
   * mode 'category': listings.category {main, sub?, sub2?}.
   */
  category?: { [key: string]: any; } | null;
  /**
   * mode 'smart': the rule. 'under_price' uses priceMaxCents.
   */
  smart?: CreateStorefrontProfileSuggestShelveResponseDataShelvesSourceSmartEnum;
  /**
   * Narrowing filters, any mode but manual.
   */
  priceMinCents?: number | null;
  priceMaxCents?: number | null;
  conditions?: Array<string> | null;
  /**
   * Tags to leave out (e.g. "hidden").
   */
  excludeTags?: Array<string> | null;
  /**
   * Fine-grained program filters (on sale, group buy, rentable, members only…), any mode but manual (./filters.ts).
   */
  filters?: { [key: string]: any; } | null;
  /**
   * W6 trade sites: only items in these wholesale catalogs (crossly_catalogs ids), any mode but manual. On a trade
   * site every source already draws from the store's wholesale catalogs; this narrows it to some of them. A retail
   * source that names catalogs is narrowed the same way.
   */
  catalogIds?: Array<string> | null;
  sort: CreateStorefrontProfileSuggestShelveResponseDataShelvesSourceSortEnum;
  /**
   * 1..48 (manual: up to the picks).
   */
  limit: number;
}

export enum CreateStorefrontProfileSuggestShelveResponseDataShelvesSourceModeEnum {
  All = 'all',
  Category = 'category',
  Tags = 'tags',
  Manual = 'manual',
  Smart = 'smart'
}/**
*/
export enum CreateStorefrontProfileSuggestShelveResponseDataShelvesSourceTagMatchEnum {
  All = 'all',
  Any = 'any'
}/**
*/
export enum CreateStorefrontProfileSuggestShelveResponseDataShelvesSourceSmartEnum {
  Newest = 'newest',
  EndingSoon = 'ending_soon',
  BackInStock = 'back_in_stock',
  OnSale = 'on_sale',
  PriceDrops = 'price_drops',
  BestSellers = 'best_sellers',
  MostViewed = 'most_viewed',
  MostSaved = 'most_saved',
  UnderPrice = 'under_price'
}/**
*/
export enum CreateStorefrontProfileSuggestShelveResponseDataShelvesSourceSortEnum {
  Manual = 'manual',
  Title = 'title',
  Newest = 'newest',
  Popular = 'popular',
  PriceAsc = 'price_asc',
  PriceDesc = 'price_desc'
}

export function CreateStorefrontProfileSuggestShelveResponseDataShelvesSourceFromJSON(json: any): CreateStorefrontProfileSuggestShelveResponseDataShelvesSource {
  return CreateStorefrontProfileSuggestShelveResponseDataShelvesSourceFromJSONTyped(json, false);
}

export function CreateStorefrontProfileSuggestShelveResponseDataShelvesSourceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontProfileSuggestShelveResponseDataShelvesSource {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'tagMatch': !exists(json, 'tagMatch') ? undefined : json['tagMatch'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'smart': !exists(json, 'smart') ? undefined : json['smart'],
    'priceMinCents': !exists(json, 'priceMinCents') ? undefined : json['priceMinCents'],
    'priceMaxCents': !exists(json, 'priceMaxCents') ? undefined : json['priceMaxCents'],
    'conditions': !exists(json, 'conditions') ? undefined : json['conditions'],
    'excludeTags': !exists(json, 'excludeTags') ? undefined : json['excludeTags'],
    'filters': !exists(json, 'filters') ? undefined : json['filters'],
    'catalogIds': !exists(json, 'catalogIds') ? undefined : json['catalogIds'],
    'sort': json['sort'],
    'limit': json['limit'],
  };
}

export function CreateStorefrontProfileSuggestShelveResponseDataShelvesSourceToJSON(value?: CreateStorefrontProfileSuggestShelveResponseDataShelvesSource | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'listingIds': value.listingIds,
    'tags': value.tags,
    'tagMatch': value.tagMatch,
    'category': value.category,
    'smart': value.smart,
    'priceMinCents': value.priceMinCents,
    'priceMaxCents': value.priceMaxCents,
    'conditions': value.conditions,
    'excludeTags': value.excludeTags,
    'filters': value.filters,
    'catalogIds': value.catalogIds,
    'sort': value.sort,
    'limit': value.limit,
  };
}

