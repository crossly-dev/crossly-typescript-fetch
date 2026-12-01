import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontHighlightsItemItemsMediaTransform,
  ListStorefrontHighlightsItemItemsMediaTransformFromJSON,
  ListStorefrontHighlightsItemItemsMediaTransformFromJSONTyped,
  ListStorefrontHighlightsItemItemsMediaTransformToJSON,
} from './ListStorefrontHighlightsItemItemsMediaTransform.ts';

export interface ListStorefrontStoryArchiveItem {
  id: string;
  mediaUrl: string;
  mediaKind: ListStorefrontStoryArchiveItemMediaKindEnum;
  caption?: string | null;
  fit: ListStorefrontStoryArchiveItemFitEnum;
  mediaTransform: ListStorefrontHighlightsItemItemsMediaTransform;
  taggedListingIds: Array<string>;
  postedAt: string;
  expiresAt: string;
  /**
   * Still up (crossly_seller_stories) vs archived (crossly_story_archive).
   */
  active: boolean;
}

export enum ListStorefrontStoryArchiveItemMediaKindEnum {
  Image = 'image',
  Video = 'video'
}/**
*/
export enum ListStorefrontStoryArchiveItemFitEnum {
  Cover = 'cover',
  Contain = 'contain'
}

export function ListStorefrontStoryArchiveItemFromJSON(json: any): ListStorefrontStoryArchiveItem {
  return ListStorefrontStoryArchiveItemFromJSONTyped(json, false);
}

export function ListStorefrontStoryArchiveItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontStoryArchiveItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'mediaUrl': json['mediaUrl'],
    'mediaKind': json['mediaKind'],
    'caption': !exists(json, 'caption') ? undefined : json['caption'],
    'fit': json['fit'],
    'mediaTransform': ListStorefrontHighlightsItemItemsMediaTransformFromJSON(json['mediaTransform']),
    'taggedListingIds': json['taggedListingIds'],
    'postedAt': json['postedAt'],
    'expiresAt': json['expiresAt'],
    'active': json['active'],
  };
}

export function ListStorefrontStoryArchiveItemToJSON(value?: ListStorefrontStoryArchiveItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'mediaUrl': value.mediaUrl,
    'mediaKind': value.mediaKind,
    'caption': value.caption,
    'fit': value.fit,
    'mediaTransform': ListStorefrontHighlightsItemItemsMediaTransformToJSON(value.mediaTransform),
    'taggedListingIds': value.taggedListingIds,
    'postedAt': value.postedAt,
    'expiresAt': value.expiresAt,
    'active': value.active,
  };
}

