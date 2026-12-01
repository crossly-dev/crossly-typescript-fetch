import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldExperienceGalleryRoleItemExternal,
  UpdateWorldExperienceGalleryRoleItemExternalFromJSON,
  UpdateWorldExperienceGalleryRoleItemExternalFromJSONTyped,
  UpdateWorldExperienceGalleryRoleItemExternalToJSON,
} from './UpdateWorldExperienceGalleryRoleItemExternal.ts';

/**
 * `external`: a YouTube / Vimeo trailer (its privacy-enhanced player, loaded only on a click); null: our own clip.
 */
export interface GetWorldGameByGameResponseDataArtTrailer {
  url: string;
  posterUrl?: string | null;
  external?: UpdateWorldExperienceGalleryRoleItemExternal | null;
}

export function GetWorldGameByGameResponseDataArtTrailerFromJSON(json: any): GetWorldGameByGameResponseDataArtTrailer {
  return GetWorldGameByGameResponseDataArtTrailerFromJSONTyped(json, false);
}

export function GetWorldGameByGameResponseDataArtTrailerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameByGameResponseDataArtTrailer {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'url': json['url'],
    'posterUrl': !exists(json, 'posterUrl') ? undefined : json['posterUrl'],
    'external': !exists(json, 'external') ? undefined : UpdateWorldExperienceGalleryRoleItemExternalFromJSON(json['external']),
  };
}

export function GetWorldGameByGameResponseDataArtTrailerToJSON(value?: GetWorldGameByGameResponseDataArtTrailer | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'url': value.url,
    'posterUrl': value.posterUrl,
    'external': UpdateWorldExperienceGalleryRoleItemExternalToJSON(value.external),
  };
}

