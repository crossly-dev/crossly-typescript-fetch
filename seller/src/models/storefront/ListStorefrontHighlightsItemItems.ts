import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontHighlightsItemItemsListing,
  ListStorefrontHighlightsItemItemsListingFromJSON,
  ListStorefrontHighlightsItemItemsListingFromJSONTyped,
  ListStorefrontHighlightsItemItemsListingToJSON,
} from './ListStorefrontHighlightsItemItemsListing.ts';
import {
  ListStorefrontHighlightsItemItemsMediaTransform,
  ListStorefrontHighlightsItemItemsMediaTransformFromJSON,
  ListStorefrontHighlightsItemItemsMediaTransformFromJSONTyped,
  ListStorefrontHighlightsItemItemsMediaTransformToJSON,
} from './ListStorefrontHighlightsItemItemsMediaTransform.ts';

export interface ListStorefrontHighlightsItemItems {
  caption?: string | null;
  fit: ListStorefrontHighlightsItemItemsFitEnum;
  mediaTransform: ListStorefrontHighlightsItemItemsMediaTransform;
  listing?: ListStorefrontHighlightsItemItemsListing | null;
  /**
   * Every product the slide's stickers name, resolved, so a sticker on the slide is tappable too.
   */
  stickerListings: Array<{ [key: string]: any; }>;
  /**
   * Owner reads only: the story it was copied from (the picker marks those as already added).
   */
  sourceStoryId?: string | null;
  id: string;
  mediaUrl: string;
  mediaType: ListStorefrontHighlightsItemItemsMediaTypeEnum;
  /**
   * Optional product tie-in (tap → the listing).
   */
  listingId?: string | null;
  durationMs: number;
  /**
   * When the original story was posted.
   */
  postedAt: string;
}

export enum ListStorefrontHighlightsItemItemsFitEnum {
  Cover = 'cover',
  Contain = 'contain'
}/**
*/
export enum ListStorefrontHighlightsItemItemsMediaTypeEnum {
  Image = 'image',
  Video = 'video'
}

export function ListStorefrontHighlightsItemItemsFromJSON(json: any): ListStorefrontHighlightsItemItems {
  return ListStorefrontHighlightsItemItemsFromJSONTyped(json, false);
}

export function ListStorefrontHighlightsItemItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontHighlightsItemItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'caption': !exists(json, 'caption') ? undefined : json['caption'],
    'fit': json['fit'],
    'mediaTransform': ListStorefrontHighlightsItemItemsMediaTransformFromJSON(json['mediaTransform']),
    'listing': !exists(json, 'listing') ? undefined : ListStorefrontHighlightsItemItemsListingFromJSON(json['listing']),
    'stickerListings': json['stickerListings'],
    'sourceStoryId': !exists(json, 'sourceStoryId') ? undefined : json['sourceStoryId'],
    'id': json['id'],
    'mediaUrl': json['mediaUrl'],
    'mediaType': json['mediaType'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'durationMs': json['durationMs'],
    'postedAt': json['postedAt'],
  };
}

export function ListStorefrontHighlightsItemItemsToJSON(value?: ListStorefrontHighlightsItemItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'caption': value.caption,
    'fit': value.fit,
    'mediaTransform': ListStorefrontHighlightsItemItemsMediaTransformToJSON(value.mediaTransform),
    'listing': ListStorefrontHighlightsItemItemsListingToJSON(value.listing),
    'stickerListings': value.stickerListings,
    'sourceStoryId': value.sourceStoryId,
    'id': value.id,
    'mediaUrl': value.mediaUrl,
    'mediaType': value.mediaType,
    'listingId': value.listingId,
    'durationMs': value.durationMs,
    'postedAt': value.postedAt,
  };
}

