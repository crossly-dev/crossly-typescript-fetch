import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldPlaceLiveResponseDataStream {
  id: string;
  title: string;
  /**
   * A direct HLS/MP4 URL a screen can play, or null (a provider embed).
   */
  playbackUrl?: string | null;
  coverImageUrl?: string | null;
}

export function GetWorldPlaceLiveResponseDataStreamFromJSON(json: any): GetWorldPlaceLiveResponseDataStream {
  return GetWorldPlaceLiveResponseDataStreamFromJSONTyped(json, false);
}

export function GetWorldPlaceLiveResponseDataStreamFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceLiveResponseDataStream {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'playbackUrl': !exists(json, 'playbackUrl') ? undefined : json['playbackUrl'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
  };
}

export function GetWorldPlaceLiveResponseDataStreamToJSON(value?: GetWorldPlaceLiveResponseDataStream | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'playbackUrl': value.playbackUrl,
    'coverImageUrl': value.coverImageUrl,
  };
}

