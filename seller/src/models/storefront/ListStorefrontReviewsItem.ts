import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontReviewsItemReply,
  ListStorefrontReviewsItemReplyFromJSON,
  ListStorefrontReviewsItemReplyFromJSONTyped,
  ListStorefrontReviewsItemReplyToJSON,
} from './ListStorefrontReviewsItemReply.ts';

export interface ListStorefrontReviewsItem {
  /**
   * The row id (crossly_reviews or imported_reviews; uuids never collide).
   */
  id: string;
  source: ListStorefrontReviewsItemSourceEnum;
  /**
   * 1..5. eBay feedback has no stars: Positive = 5, Neutral = 3, Negative = 1 (ebayFeedbackRating).
   */
  rating: number;
  body?: string | null;
  /**
   * The reviewer, masked (`a***e`); null when the marketplace gave none.
   */
  reviewer?: string | null;
  itemTitle?: string | null;
  /**
   * When the buyer left it (for an imported review, when they left it on the marketplace).
   */
  leftAt: string;
  reply?: ListStorefrontReviewsItemReply | null;
  hidden: boolean;
  featured: boolean;
  /**
   * Excluded from the public rating by the shill check (Crossly reviews only; services/fraud/shill.ts).
   */
  countsTowardRating: boolean;
}

export enum ListStorefrontReviewsItemSourceEnum {
  Ebay = 'ebay',
  Etsy = 'etsy',
  Crossly = 'crossly'
}

export function ListStorefrontReviewsItemFromJSON(json: any): ListStorefrontReviewsItem {
  return ListStorefrontReviewsItemFromJSONTyped(json, false);
}

export function ListStorefrontReviewsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontReviewsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'source': json['source'],
    'rating': json['rating'],
    'body': !exists(json, 'body') ? undefined : json['body'],
    'reviewer': !exists(json, 'reviewer') ? undefined : json['reviewer'],
    'itemTitle': !exists(json, 'itemTitle') ? undefined : json['itemTitle'],
    'leftAt': json['leftAt'],
    'reply': !exists(json, 'reply') ? undefined : ListStorefrontReviewsItemReplyFromJSON(json['reply']),
    'hidden': json['hidden'],
    'featured': json['featured'],
    'countsTowardRating': json['countsTowardRating'],
  };
}

export function ListStorefrontReviewsItemToJSON(value?: ListStorefrontReviewsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'source': value.source,
    'rating': value.rating,
    'body': value.body,
    'reviewer': value.reviewer,
    'itemTitle': value.itemTitle,
    'leftAt': value.leftAt,
    'reply': ListStorefrontReviewsItemReplyToJSON(value.reply),
    'hidden': value.hidden,
    'featured': value.featured,
    'countsTowardRating': value.countsTowardRating,
  };
}

