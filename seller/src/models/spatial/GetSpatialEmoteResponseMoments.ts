import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialEmoteResponseMomentsPayload,
  GetSpatialEmoteResponseMomentsPayloadFromJSON,
  GetSpatialEmoteResponseMomentsPayloadFromJSONTyped,
  GetSpatialEmoteResponseMomentsPayloadToJSON,
} from './GetSpatialEmoteResponseMomentsPayload.ts';

export interface GetSpatialEmoteResponseMoments {
  id: string;
  kind: GetSpatialEmoteResponseMomentsKindEnum;
  payload: GetSpatialEmoteResponseMomentsPayload;
  earnedAt: string;
}

export enum GetSpatialEmoteResponseMomentsKindEnum {
  Handshake = 'handshake',
  Unbox = 'unbox',
  SlabFlip = 'slab_flip'
}

export function GetSpatialEmoteResponseMomentsFromJSON(json: any): GetSpatialEmoteResponseMoments {
  return GetSpatialEmoteResponseMomentsFromJSONTyped(json, false);
}

export function GetSpatialEmoteResponseMomentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialEmoteResponseMoments {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'payload': GetSpatialEmoteResponseMomentsPayloadFromJSON(json['payload']),
    'earnedAt': json['earnedAt'],
  };
}

export function GetSpatialEmoteResponseMomentsToJSON(value?: GetSpatialEmoteResponseMoments | null): any {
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
  };
}

