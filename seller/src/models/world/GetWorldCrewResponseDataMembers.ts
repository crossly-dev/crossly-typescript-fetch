import { exists, mapValues } from '../../runtime.ts';
import {
  NameSlug2,
  NameSlug2FromJSON,
  NameSlug2FromJSONTyped,
  NameSlug2ToJSON,
} from '../common/NameSlug2.ts';

export interface GetWorldCrewResponseDataMembers {
  userId: string;
  name: string;
  you: boolean;
  room?: NameSlug2 | null;
}

export function GetWorldCrewResponseDataMembersFromJSON(json: any): GetWorldCrewResponseDataMembers {
  return GetWorldCrewResponseDataMembersFromJSONTyped(json, false);
}

export function GetWorldCrewResponseDataMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCrewResponseDataMembers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'name': json['name'],
    'you': json['you'],
    'room': !exists(json, 'room') ? undefined : NameSlug2FromJSON(json['room']),
  };
}

export function GetWorldCrewResponseDataMembersToJSON(value?: GetWorldCrewResponseDataMembers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'name': value.name,
    'you': value.you,
    'room': NameSlug2ToJSON(value.room),
  };
}

