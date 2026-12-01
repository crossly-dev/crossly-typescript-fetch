import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerListingSellerReviewsItemItem,
  ListBuyerListingSellerReviewsItemItemFromJSON,
  ListBuyerListingSellerReviewsItemItemFromJSONTyped,
  ListBuyerListingSellerReviewsItemItemToJSON,
} from './ListBuyerListingSellerReviewsItemItem.ts';
import {
  ListBuyerListingSellerReviewsItemMedia,
  ListBuyerListingSellerReviewsItemMediaFromJSON,
  ListBuyerListingSellerReviewsItemMediaFromJSONTyped,
  ListBuyerListingSellerReviewsItemMediaToJSON,
} from './ListBuyerListingSellerReviewsItemMedia.ts';

export interface ListBuyerListingSellerReviewsItem {
  id: string;
  rating: number;
  body?: string | null;
  media: Array<ListBuyerListingSellerReviewsItemMedia>;
  sellerReply?: string | null;
  reviewer?: string | null;
  item: ListBuyerListingSellerReviewsItemItem;
  createdAt: string;
}

export function ListBuyerListingSellerReviewsItemFromJSON(json: any): ListBuyerListingSellerReviewsItem {
  return ListBuyerListingSellerReviewsItemFromJSONTyped(json, false);
}

export function ListBuyerListingSellerReviewsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerListingSellerReviewsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'rating': json['rating'],
    'body': !exists(json, 'body') ? undefined : json['body'],
    'media': ((json['media'] as Array<any>).map(ListBuyerListingSellerReviewsItemMediaFromJSON)),
    'sellerReply': !exists(json, 'sellerReply') ? undefined : json['sellerReply'],
    'reviewer': !exists(json, 'reviewer') ? undefined : json['reviewer'],
    'item': ListBuyerListingSellerReviewsItemItemFromJSON(json['item']),
    'createdAt': json['createdAt'],
  };
}

export function ListBuyerListingSellerReviewsItemToJSON(value?: ListBuyerListingSellerReviewsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'rating': value.rating,
    'body': value.body,
    'media': ((value.media as Array<any>).map(ListBuyerListingSellerReviewsItemMediaToJSON)),
    'sellerReply': value.sellerReply,
    'reviewer': value.reviewer,
    'item': ListBuyerListingSellerReviewsItemItemToJSON(value.item),
    'createdAt': value.createdAt,
  };
}

