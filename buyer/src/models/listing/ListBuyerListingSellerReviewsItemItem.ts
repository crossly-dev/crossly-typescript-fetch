import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerListingSellerReviewsItemItem {
  title?: string | null;
  slug?: string | null;
}

export function ListBuyerListingSellerReviewsItemItemFromJSON(json: any): ListBuyerListingSellerReviewsItemItem {
  return ListBuyerListingSellerReviewsItemItemFromJSONTyped(json, false);
}

export function ListBuyerListingSellerReviewsItemItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerListingSellerReviewsItemItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
  };
}

export function ListBuyerListingSellerReviewsItemItemToJSON(value?: ListBuyerListingSellerReviewsItemItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'slug': value.slug,
  };
}

