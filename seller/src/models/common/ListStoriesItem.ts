import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontHighlightsItemItemsMediaTransform,
  ListStorefrontHighlightsItemItemsMediaTransformFromJSON,
  ListStorefrontHighlightsItemItemsMediaTransformFromJSONTyped,
  ListStorefrontHighlightsItemItemsMediaTransformToJSON,
} from '../storefront/ListStorefrontHighlightsItemItemsMediaTransform.ts';
import {
  ListStoriesItemOverlaysItem,
  ListStoriesItemOverlaysItemFromJSON,
  ListStoriesItemOverlaysItemFromJSONTyped,
  ListStoriesItemOverlaysItemToJSON,
} from './ListStoriesItemOverlaysItem.ts';

export interface ListStoriesItem {
  id: string;
  mediaUrl: string;
  mediaKind: string;
  caption?: string | null;
  taggedListingIds: Array<string>;
  overlays: Array<ListStoriesItemOverlaysItem>;
  fit: string;
  mediaTransform: ListStorefrontHighlightsItemItemsMediaTransform;
  audience: string;
  batchId?: string | null;
  position: number;
  viewCount: number;
  expiresAt: string;
  createdAt: string;
  /**
   * Scheduled: when it goes up (ISO); null once it is up.
   */
  publishAt?: string | null;
}

export function ListStoriesItemFromJSON(json: any): ListStoriesItem {
  return ListStoriesItemFromJSONTyped(json, false);
}

export function ListStoriesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStoriesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'mediaUrl': json['mediaUrl'],
    'mediaKind': json['mediaKind'],
    'caption': !exists(json, 'caption') ? undefined : json['caption'],
    'taggedListingIds': json['taggedListingIds'],
    'overlays': ((json['overlays'] as Array<any>).map(ListStoriesItemOverlaysItemFromJSON)),
    'fit': json['fit'],
    'mediaTransform': ListStorefrontHighlightsItemItemsMediaTransformFromJSON(json['mediaTransform']),
    'audience': json['audience'],
    'batchId': !exists(json, 'batchId') ? undefined : json['batchId'],
    'position': json['position'],
    'viewCount': json['viewCount'],
    'expiresAt': json['expiresAt'],
    'createdAt': json['createdAt'],
    'publishAt': !exists(json, 'publishAt') ? undefined : json['publishAt'],
  };
}

export function ListStoriesItemToJSON(value?: ListStoriesItem | null): any {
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
    'taggedListingIds': value.taggedListingIds,
    'overlays': ((value.overlays as Array<any>).map(ListStoriesItemOverlaysItemToJSON)),
    'fit': value.fit,
    'mediaTransform': ListStorefrontHighlightsItemItemsMediaTransformToJSON(value.mediaTransform),
    'audience': value.audience,
    'batchId': value.batchId,
    'position': value.position,
    'viewCount': value.viewCount,
    'expiresAt': value.expiresAt,
    'createdAt': value.createdAt,
    'publishAt': value.publishAt,
  };
}

