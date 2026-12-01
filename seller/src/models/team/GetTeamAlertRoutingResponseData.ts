import { exists, mapValues } from '../../runtime.ts';
import {
  GetTeamAlertRoutingResponseDataGroups,
  GetTeamAlertRoutingResponseDataGroupsFromJSON,
  GetTeamAlertRoutingResponseDataGroupsFromJSONTyped,
  GetTeamAlertRoutingResponseDataGroupsToJSON,
} from './GetTeamAlertRoutingResponseDataGroups.ts';
import {
  GetTeamAlertRoutingResponseDataMembers,
  GetTeamAlertRoutingResponseDataMembersFromJSON,
  GetTeamAlertRoutingResponseDataMembersFromJSONTyped,
  GetTeamAlertRoutingResponseDataMembersToJSON,
} from './GetTeamAlertRoutingResponseDataMembers.ts';

export interface GetTeamAlertRoutingResponseData {
  storefrontId: string;
  storeName: string;
  /**
   * The owner, or a teammate with team.manage in this store.
   */
  canManage: boolean;
  /**
   * The teammates who work in this store (who may be picked).
   */
  members: Array<GetTeamAlertRoutingResponseDataMembers>;
  groups: Array<GetTeamAlertRoutingResponseDataGroups>;
}

export function GetTeamAlertRoutingResponseDataFromJSON(json: any): GetTeamAlertRoutingResponseData {
  return GetTeamAlertRoutingResponseDataFromJSONTyped(json, false);
}

export function GetTeamAlertRoutingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamAlertRoutingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': json['storefrontId'],
    'storeName': json['storeName'],
    'canManage': json['canManage'],
    'members': ((json['members'] as Array<any>).map(GetTeamAlertRoutingResponseDataMembersFromJSON)),
    'groups': ((json['groups'] as Array<any>).map(GetTeamAlertRoutingResponseDataGroupsFromJSON)),
  };
}

export function GetTeamAlertRoutingResponseDataToJSON(value?: GetTeamAlertRoutingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
    'storeName': value.storeName,
    'canManage': value.canManage,
    'members': ((value.members as Array<any>).map(GetTeamAlertRoutingResponseDataMembersToJSON)),
    'groups': ((value.groups as Array<any>).map(GetTeamAlertRoutingResponseDataGroupsToJSON)),
  };
}

