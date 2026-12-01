import { exists, mapValues } from '../../runtime.ts';
import {
  AuctionRoom,
  AuctionRoomFromJSON,
  AuctionRoomFromJSONTyped,
  AuctionRoomToJSON,
} from '../common/AuctionRoom.ts';
import {
  GetSpatialAuctionPublicResponseDataAuctionCurrentLot,
  GetSpatialAuctionPublicResponseDataAuctionCurrentLotFromJSON,
  GetSpatialAuctionPublicResponseDataAuctionCurrentLotFromJSONTyped,
  GetSpatialAuctionPublicResponseDataAuctionCurrentLotToJSON,
} from './GetSpatialAuctionPublicResponseDataAuctionCurrentLot.ts';

export interface GetSpatialAuctionPublicResponseDataAuction {
  sceneId: string;
  sessionId: string;
  title: string;
  status: string;
  scheduledAt: Date;
  startedAt?: Date | null;
  endedAt?: Date | null;
  lotCount: number;
  remainingLots: number;
  currentLot?: GetSpatialAuctionPublicResponseDataAuctionCurrentLot | null;
  /**
   * The server's clock at the moment this was read.
   * 
   * There is no per-lot deadline to report and this deliberately does not
   * invent one: the session is AUCTIONEER-driven — a lot closes when a human
   * hits hammer, not when a timer expires. A countdown rendered from a
   * fabricated deadline would be a lie the room tells confidently, and the
   * honest alternative is to hand the client the server's own clock so it can
   * age "started 4 minutes ago" without trusting the visitor's wall clock.
   */
  serverTime: Date;
  topics: AuctionRoom;
}

export function GetSpatialAuctionPublicResponseDataAuctionFromJSON(json: any): GetSpatialAuctionPublicResponseDataAuction {
  return GetSpatialAuctionPublicResponseDataAuctionFromJSONTyped(json, false);
}

export function GetSpatialAuctionPublicResponseDataAuctionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialAuctionPublicResponseDataAuction {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sceneId': json['sceneId'],
    'sessionId': json['sessionId'],
    'title': json['title'],
    'status': json['status'],
    'scheduledAt': (new Date(json['scheduledAt'])),
    'startedAt': !exists(json, 'startedAt') ? undefined : (json['startedAt'] === null ? null : new Date(json['startedAt'])),
    'endedAt': !exists(json, 'endedAt') ? undefined : (json['endedAt'] === null ? null : new Date(json['endedAt'])),
    'lotCount': json['lotCount'],
    'remainingLots': json['remainingLots'],
    'currentLot': !exists(json, 'currentLot') ? undefined : GetSpatialAuctionPublicResponseDataAuctionCurrentLotFromJSON(json['currentLot']),
    'serverTime': (new Date(json['serverTime'])),
    'topics': AuctionRoomFromJSON(json['topics']),
  };
}

export function GetSpatialAuctionPublicResponseDataAuctionToJSON(value?: GetSpatialAuctionPublicResponseDataAuction | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sceneId': value.sceneId,
    'sessionId': value.sessionId,
    'title': value.title,
    'status': value.status,
    'scheduledAt': (value.scheduledAt.toISOString()),
    'startedAt': value.startedAt === undefined ? undefined : (value.startedAt === null ? null : value.startedAt.toISOString()),
    'endedAt': value.endedAt === undefined ? undefined : (value.endedAt === null ? null : value.endedAt.toISOString()),
    'lotCount': value.lotCount,
    'remainingLots': value.remainingLots,
    'currentLot': GetSpatialAuctionPublicResponseDataAuctionCurrentLotToJSON(value.currentLot),
    'serverTime': (value.serverTime.toISOString()),
    'topics': AuctionRoomToJSON(value.topics),
  };
}

