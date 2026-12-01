import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceGalleryRequest {
  kind: CreateWorldExperienceGalleryRequestKindEnum;
  url: string;
  posterUrl?: string | null;
  caption?: string;
  role?: CreateWorldExperienceGalleryRequestRoleEnum;
}

export enum CreateWorldExperienceGalleryRequestKindEnum {
  Image = 'image',
  Video = 'video'
}/**
*/
export enum CreateWorldExperienceGalleryRequestRoleEnum {
  Trailer = 'trailer',
  Thumbnail = 'thumbnail',
  Icon = 'icon',
  Gallery = 'gallery'
}

export function CreateWorldExperienceGalleryRequestFromJSON(json: any): CreateWorldExperienceGalleryRequest {
  return CreateWorldExperienceGalleryRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceGalleryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceGalleryRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'url': json['url'],
    'posterUrl': !exists(json, 'posterUrl') ? undefined : json['posterUrl'],
    'caption': !exists(json, 'caption') ? undefined : json['caption'],
    'role': !exists(json, 'role') ? undefined : json['role'],
  };
}

export function CreateWorldExperienceGalleryRequestToJSON(value?: CreateWorldExperienceGalleryRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'url': value.url,
    'posterUrl': value.posterUrl,
    'caption': value.caption,
    'role': value.role,
  };
}

