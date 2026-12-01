import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldExperienceGalleryRoleItemExternal,
  UpdateWorldExperienceGalleryRoleItemExternalFromJSON,
  UpdateWorldExperienceGalleryRoleItemExternalFromJSONTyped,
  UpdateWorldExperienceGalleryRoleItemExternalToJSON,
} from './UpdateWorldExperienceGalleryRoleItemExternal.ts';

export interface GetWorldGameByGameResponseDataGallery {
  id: string;
  kind: GetWorldGameByGameResponseDataGalleryKindEnum;
  /**
   * The file on Crossly's CDN.
   */
  url: string;
  /**
   * A video's still (null: none; show the game's art).
   */
  posterUrl?: string | null;
  caption: string;
  /**
   * Where it shows (1176): the gallery, or the game's icon / thumbnail / trailer (@crosslister/shared/carnival media.ts).
   */
  role?: GetWorldGameByGameResponseDataGalleryRoleEnum;
  external?: UpdateWorldExperienceGalleryRoleItemExternal | null;
}

export enum GetWorldGameByGameResponseDataGalleryKindEnum {
  Image = 'image',
  Video = 'video'
}/**
*/
export enum GetWorldGameByGameResponseDataGalleryRoleEnum {
  Trailer = 'trailer',
  Thumbnail = 'thumbnail',
  Icon = 'icon',
  Gallery = 'gallery'
}

export function GetWorldGameByGameResponseDataGalleryFromJSON(json: any): GetWorldGameByGameResponseDataGallery {
  return GetWorldGameByGameResponseDataGalleryFromJSONTyped(json, false);
}

export function GetWorldGameByGameResponseDataGalleryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameByGameResponseDataGallery {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'url': json['url'],
    'posterUrl': !exists(json, 'posterUrl') ? undefined : json['posterUrl'],
    'caption': json['caption'],
    'role': !exists(json, 'role') ? undefined : json['role'],
    'external': !exists(json, 'external') ? undefined : UpdateWorldExperienceGalleryRoleItemExternalFromJSON(json['external']),
  };
}

export function GetWorldGameByGameResponseDataGalleryToJSON(value?: GetWorldGameByGameResponseDataGallery | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'url': value.url,
    'posterUrl': value.posterUrl,
    'caption': value.caption,
    'role': value.role,
    'external': UpdateWorldExperienceGalleryRoleItemExternalToJSON(value.external),
  };
}

