import { exists, mapValues } from '../../runtime.ts';
import {
  GetTeamMemberResponseDataStores,
  GetTeamMemberResponseDataStoresFromJSON,
  GetTeamMemberResponseDataStoresFromJSONTyped,
  GetTeamMemberResponseDataStoresToJSON,
} from './GetTeamMemberResponseDataStores.ts';

export interface ListTeamMembersItem {
  id: string;
  memberUserId: string;
  email?: string | null;
  displayName?: string | null;
  avatarUrl?: string | null;
  role: string;
  addedAt: string;
  lastActiveAt?: string | null;
  stores: Array<GetTeamMemberResponseDataStores>;
}

export function ListTeamMembersItemFromJSON(json: any): ListTeamMembersItem {
  return ListTeamMembersItemFromJSONTyped(json, false);
}

export function ListTeamMembersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTeamMembersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'memberUserId': json['memberUserId'],
    'email': !exists(json, 'email') ? undefined : json['email'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'avatarUrl': !exists(json, 'avatarUrl') ? undefined : json['avatarUrl'],
    'role': json['role'],
    'addedAt': json['addedAt'],
    'lastActiveAt': !exists(json, 'lastActiveAt') ? undefined : json['lastActiveAt'],
    'stores': ((json['stores'] as Array<any>).map(GetTeamMemberResponseDataStoresFromJSON)),
  };
}

export function ListTeamMembersItemToJSON(value?: ListTeamMembersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'memberUserId': value.memberUserId,
    'email': value.email,
    'displayName': value.displayName,
    'avatarUrl': value.avatarUrl,
    'role': value.role,
    'addedAt': value.addedAt,
    'lastActiveAt': value.lastActiveAt,
    'stores': ((value.stores as Array<any>).map(GetTeamMemberResponseDataStoresToJSON)),
  };
}

