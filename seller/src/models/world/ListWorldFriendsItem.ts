import { exists, mapValues } from '../../runtime.ts';
import {
  NameSlug2,
  NameSlug2FromJSON,
  NameSlug2FromJSONTyped,
  NameSlug2ToJSON,
} from '../common/NameSlug2.ts';

export interface ListWorldFriendsItem {
  userId: string;
  displayName?: string | null;
  room?: NameSlug2 | null;
  homeSlug?: string | null;
}

export function ListWorldFriendsItemFromJSON(json: any): ListWorldFriendsItem {
  return ListWorldFriendsItemFromJSONTyped(json, false);
}

export function ListWorldFriendsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldFriendsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'room': !exists(json, 'room') ? undefined : NameSlug2FromJSON(json['room']),
    'homeSlug': !exists(json, 'homeSlug') ? undefined : json['homeSlug'],
  };
}

export function ListWorldFriendsItemToJSON(value?: ListWorldFriendsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'displayName': value.displayName,
    'room': NameSlug2ToJSON(value.room),
    'homeSlug': value.homeSlug,
  };
}

