import { exists, mapValues } from '../../runtime.ts';
import {
  AuctionRoom,
  AuctionRoomFromJSON,
  AuctionRoomFromJSONTyped,
  AuctionRoomToJSON,
} from '../common/AuctionRoom.ts';

export interface ListSpatialAuctionRoomsItem {
  sceneId: string;
  sceneName: string;
  publicSlug?: string | null;
  visibility: string;
  sessionId: string;
  sessionTitle: string;
  status: string;
  scheduledAt: Date;
  startedAt?: Date | null;
  endedAt?: Date | null;
  linkedAt: Date;
  topics: AuctionRoom;
}

export function ListSpatialAuctionRoomsItemFromJSON(json: any): ListSpatialAuctionRoomsItem {
  return ListSpatialAuctionRoomsItemFromJSONTyped(json, false);
}

export function ListSpatialAuctionRoomsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialAuctionRoomsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sceneId': json['sceneId'],
    'sceneName': json['sceneName'],
    'publicSlug': !exists(json, 'publicSlug') ? undefined : json['publicSlug'],
    'visibility': json['visibility'],
    'sessionId': json['sessionId'],
    'sessionTitle': json['sessionTitle'],
    'status': json['status'],
    'scheduledAt': (new Date(json['scheduledAt'])),
    'startedAt': !exists(json, 'startedAt') ? undefined : (json['startedAt'] === null ? null : new Date(json['startedAt'])),
    'endedAt': !exists(json, 'endedAt') ? undefined : (json['endedAt'] === null ? null : new Date(json['endedAt'])),
    'linkedAt': (new Date(json['linkedAt'])),
    'topics': AuctionRoomFromJSON(json['topics']),
  };
}

export function ListSpatialAuctionRoomsItemToJSON(value?: ListSpatialAuctionRoomsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sceneId': value.sceneId,
    'sceneName': value.sceneName,
    'publicSlug': value.publicSlug,
    'visibility': value.visibility,
    'sessionId': value.sessionId,
    'sessionTitle': value.sessionTitle,
    'status': value.status,
    'scheduledAt': (value.scheduledAt.toISOString()),
    'startedAt': value.startedAt === undefined ? undefined : (value.startedAt === null ? null : value.startedAt.toISOString()),
    'endedAt': value.endedAt === undefined ? undefined : (value.endedAt === null ? null : value.endedAt.toISOString()),
    'linkedAt': (value.linkedAt.toISOString()),
    'topics': AuctionRoomToJSON(value.topics),
  };
}

