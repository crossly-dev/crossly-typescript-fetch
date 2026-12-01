import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerListingSellerReviewsItemMedia {
  kind: string;
  url: string;
}

export function ListBuyerListingSellerReviewsItemMediaFromJSON(json: any): ListBuyerListingSellerReviewsItemMedia {
  return ListBuyerListingSellerReviewsItemMediaFromJSONTyped(json, false);
}

export function ListBuyerListingSellerReviewsItemMediaFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerListingSellerReviewsItemMedia {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'url': json['url'],
  };
}

export function ListBuyerListingSellerReviewsItemMediaToJSON(value?: ListBuyerListingSellerReviewsItemMedia | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'url': value.url,
  };
}

