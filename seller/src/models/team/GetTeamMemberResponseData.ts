import { exists, mapValues } from '../../runtime.ts';
import {
  GetTeamMemberGovernanceResponseData,
  GetTeamMemberGovernanceResponseDataFromJSON,
  GetTeamMemberGovernanceResponseDataFromJSONTyped,
  GetTeamMemberGovernanceResponseDataToJSON,
} from './GetTeamMemberGovernanceResponseData.ts';
import {
  GetTeamMemberResponseDataAddableStores,
  GetTeamMemberResponseDataAddableStoresFromJSON,
  GetTeamMemberResponseDataAddableStoresFromJSONTyped,
  GetTeamMemberResponseDataAddableStoresToJSON,
} from './GetTeamMemberResponseDataAddableStores.ts';
import {
  GetTeamMemberResponseDataStores,
  GetTeamMemberResponseDataStoresFromJSON,
  GetTeamMemberResponseDataStoresFromJSONTyped,
  GetTeamMemberResponseDataStoresToJSON,
} from './GetTeamMemberResponseDataStores.ts';

export interface GetTeamMemberResponseData {
  /**
   * Stores the caller could add them to (not yet granted, and the caller may manage).
   */
  addableStores: Array<GetTeamMemberResponseDataAddableStores>;
  /**
   * Whether "All current and future stores" can be added (owner only, not held yet).
   */
  canAddAllStores: boolean;
  /**
   * Remove from the whole team: the owner's alone.
   */
  canRemove: boolean;
  /**
   * Per store key: whether the caller may change or remove that store's access.
   */
  manageable: { [key: string]: any; };
  isSelf: boolean;
  governance: GetTeamMemberGovernanceResponseData;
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

export function GetTeamMemberResponseDataFromJSON(json: any): GetTeamMemberResponseData {
  return GetTeamMemberResponseDataFromJSONTyped(json, false);
}

export function GetTeamMemberResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamMemberResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'addableStores': ((json['addableStores'] as Array<any>).map(GetTeamMemberResponseDataAddableStoresFromJSON)),
    'canAddAllStores': json['canAddAllStores'],
    'canRemove': json['canRemove'],
    'manageable': json['manageable'],
    'isSelf': json['isSelf'],
    'governance': GetTeamMemberGovernanceResponseDataFromJSON(json['governance']),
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

export function GetTeamMemberResponseDataToJSON(value?: GetTeamMemberResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'addableStores': ((value.addableStores as Array<any>).map(GetTeamMemberResponseDataAddableStoresToJSON)),
    'canAddAllStores': value.canAddAllStores,
    'canRemove': value.canRemove,
    'manageable': value.manageable,
    'isSelf': value.isSelf,
    'governance': GetTeamMemberGovernanceResponseDataToJSON(value.governance),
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

