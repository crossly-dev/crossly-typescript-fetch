import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGameByGameResponseDataArtTrailer,
  GetWorldGameByGameResponseDataArtTrailerFromJSON,
  GetWorldGameByGameResponseDataArtTrailerFromJSONTyped,
  GetWorldGameByGameResponseDataArtTrailerToJSON,
} from './GetWorldGameByGameResponseDataArtTrailer.ts';

/**
 * The game's art by role (1176;
 */
export interface GetWorldGameByGameResponseDataArt {
  icon?: string | null;
  thumbnail?: string | null;
  trailer?: GetWorldGameByGameResponseDataArtTrailer | null;
}

export function GetWorldGameByGameResponseDataArtFromJSON(json: any): GetWorldGameByGameResponseDataArt {
  return GetWorldGameByGameResponseDataArtFromJSONTyped(json, false);
}

export function GetWorldGameByGameResponseDataArtFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameByGameResponseDataArt {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'icon': !exists(json, 'icon') ? undefined : json['icon'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'trailer': !exists(json, 'trailer') ? undefined : GetWorldGameByGameResponseDataArtTrailerFromJSON(json['trailer']),
  };
}

export function GetWorldGameByGameResponseDataArtToJSON(value?: GetWorldGameByGameResponseDataArt | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'icon': value.icon,
    'thumbnail': value.thumbnail,
    'trailer': GetWorldGameByGameResponseDataArtTrailerToJSON(value.trailer),
  };
}

