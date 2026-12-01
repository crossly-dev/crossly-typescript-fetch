import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontHighlightResponseDataItems {
  caption?: string | null;
  fit: CreateStorefrontHighlightResponseDataItemsFitEnum;
  mediaTransform: { [key: string]: any; };
  /**
   * The tie-in, resolved (null when `listingId` is null or the listing is no longer live).
   */
  listing?: { [key: string]: any; } | null;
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
  mediaType: CreateStorefrontHighlightResponseDataItemsMediaTypeEnum;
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

export enum CreateStorefrontHighlightResponseDataItemsFitEnum {
  Cover = 'cover',
  Contain = 'contain'
}/**
*/
export enum CreateStorefrontHighlightResponseDataItemsMediaTypeEnum {
  Image = 'image',
  Video = 'video'
}

export function CreateStorefrontHighlightResponseDataItemsFromJSON(json: any): CreateStorefrontHighlightResponseDataItems {
  return CreateStorefrontHighlightResponseDataItemsFromJSONTyped(json, false);
}

export function CreateStorefrontHighlightResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontHighlightResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'caption': !exists(json, 'caption') ? undefined : json['caption'],
    'fit': json['fit'],
    'mediaTransform': json['mediaTransform'],
    'listing': !exists(json, 'listing') ? undefined : json['listing'],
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

export function CreateStorefrontHighlightResponseDataItemsToJSON(value?: CreateStorefrontHighlightResponseDataItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'caption': value.caption,
    'fit': value.fit,
    'mediaTransform': value.mediaTransform,
    'listing': value.listing,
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

