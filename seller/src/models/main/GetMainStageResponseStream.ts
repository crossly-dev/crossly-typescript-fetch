import { exists, mapValues } from '../../runtime.ts';
import {
  GetMainStageResponseStreamLot,
  GetMainStageResponseStreamLotFromJSON,
  GetMainStageResponseStreamLotFromJSONTyped,
  GetMainStageResponseStreamLotToJSON,
} from './GetMainStageResponseStreamLot.ts';

/**
 * The live event's screen: a lineup host's stream while they are on air.
 */
export interface GetMainStageResponseStream {
  id: string;
  title: string;
  playbackUrl?: string | null;
  coverImageUrl?: string | null;
  host?: string | null;
  lot?: GetMainStageResponseStreamLot | null;
}

export function GetMainStageResponseStreamFromJSON(json: any): GetMainStageResponseStream {
  return GetMainStageResponseStreamFromJSONTyped(json, false);
}

export function GetMainStageResponseStreamFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMainStageResponseStream {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'playbackUrl': !exists(json, 'playbackUrl') ? undefined : json['playbackUrl'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'host': !exists(json, 'host') ? undefined : json['host'],
    'lot': !exists(json, 'lot') ? undefined : GetMainStageResponseStreamLotFromJSON(json['lot']),
  };
}

export function GetMainStageResponseStreamToJSON(value?: GetMainStageResponseStream | null): any {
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
    'host': value.host,
    'lot': GetMainStageResponseStreamLotToJSON(value.lot),
  };
}

