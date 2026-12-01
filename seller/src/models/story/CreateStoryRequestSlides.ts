import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontHighlightsItemItemsMediaTransform,
  ListStorefrontHighlightsItemItemsMediaTransformFromJSON,
  ListStorefrontHighlightsItemItemsMediaTransformFromJSONTyped,
  ListStorefrontHighlightsItemItemsMediaTransformToJSON,
} from '../storefront/ListStorefrontHighlightsItemItemsMediaTransform.ts';

export interface CreateStoryRequestSlides {
  mediaUrl: string;
  mediaKind?: CreateStoryRequestSlidesMediaKindEnum;
  caption?: string;
  taggedListingIds?: Array<string>;
  overlays?: Array<any>;
  fit?: CreateStoryRequestSlidesFitEnum;
  mediaTransform?: ListStorefrontHighlightsItemItemsMediaTransform;
}

export enum CreateStoryRequestSlidesMediaKindEnum {
  Image = 'image',
  Video = 'video'
}/**
*/
export enum CreateStoryRequestSlidesFitEnum {
  Cover = 'cover',
  Contain = 'contain'
}

export function CreateStoryRequestSlidesFromJSON(json: any): CreateStoryRequestSlides {
  return CreateStoryRequestSlidesFromJSONTyped(json, false);
}

export function CreateStoryRequestSlidesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoryRequestSlides {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mediaUrl': json['mediaUrl'],
    'mediaKind': !exists(json, 'mediaKind') ? undefined : json['mediaKind'],
    'caption': !exists(json, 'caption') ? undefined : json['caption'],
    'taggedListingIds': !exists(json, 'taggedListingIds') ? undefined : json['taggedListingIds'],
    'overlays': !exists(json, 'overlays') ? undefined : json['overlays'],
    'fit': !exists(json, 'fit') ? undefined : json['fit'],
    'mediaTransform': !exists(json, 'mediaTransform') ? undefined : ListStorefrontHighlightsItemItemsMediaTransformFromJSON(json['mediaTransform']),
  };
}

export function CreateStoryRequestSlidesToJSON(value?: CreateStoryRequestSlides | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mediaUrl': value.mediaUrl,
    'mediaKind': value.mediaKind,
    'caption': value.caption,
    'taggedListingIds': value.taggedListingIds,
    'overlays': value.overlays,
    'fit': value.fit,
    'mediaTransform': ListStorefrontHighlightsItemItemsMediaTransformToJSON(value.mediaTransform),
  };
}

