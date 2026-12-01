import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialEmoteResponseMomentsPayload,
  GetSpatialEmoteResponseMomentsPayloadFromJSON,
  GetSpatialEmoteResponseMomentsPayloadFromJSONTyped,
  GetSpatialEmoteResponseMomentsPayloadToJSON,
} from './GetSpatialEmoteResponseMomentsPayload.ts';

export interface ListSpatialMomentsItem {
  id: string;
  kind: ListSpatialMomentsItemKindEnum;
  payload: GetSpatialEmoteResponseMomentsPayload;
  earnedAt: string;
  playedAt?: string | null;
}

export enum ListSpatialMomentsItemKindEnum {
  Handshake = 'handshake',
  Unbox = 'unbox',
  SlabFlip = 'slab_flip'
}

export function ListSpatialMomentsItemFromJSON(json: any): ListSpatialMomentsItem {
  return ListSpatialMomentsItemFromJSONTyped(json, false);
}

export function ListSpatialMomentsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialMomentsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'payload': GetSpatialEmoteResponseMomentsPayloadFromJSON(json['payload']),
    'earnedAt': json['earnedAt'],
    'playedAt': !exists(json, 'playedAt') ? undefined : json['playedAt'],
  };
}

export function ListSpatialMomentsItemToJSON(value?: ListSpatialMomentsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'payload': GetSpatialEmoteResponseMomentsPayloadToJSON(value.payload),
    'earnedAt': value.earnedAt,
    'playedAt': value.playedAt,
  };
}

