import { exists, mapValues } from '../../runtime.ts';
import {
  GetTeamAlertRoutingResponseDataMembers,
  GetTeamAlertRoutingResponseDataMembersFromJSON,
  GetTeamAlertRoutingResponseDataMembersFromJSONTyped,
  GetTeamAlertRoutingResponseDataMembersToJSON,
} from './GetTeamAlertRoutingResponseDataMembers.ts';
import {
  UpdateTeamAlertRoutingResponseDataGroups,
  UpdateTeamAlertRoutingResponseDataGroupsFromJSON,
  UpdateTeamAlertRoutingResponseDataGroupsFromJSONTyped,
  UpdateTeamAlertRoutingResponseDataGroupsToJSON,
} from './UpdateTeamAlertRoutingResponseDataGroups.ts';

export interface UpdateTeamAlertRoutingResponseData {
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
  groups: Array<UpdateTeamAlertRoutingResponseDataGroups>;
}

export function UpdateTeamAlertRoutingResponseDataFromJSON(json: any): UpdateTeamAlertRoutingResponseData {
  return UpdateTeamAlertRoutingResponseDataFromJSONTyped(json, false);
}

export function UpdateTeamAlertRoutingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateTeamAlertRoutingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': json['storefrontId'],
    'storeName': json['storeName'],
    'canManage': json['canManage'],
    'members': ((json['members'] as Array<any>).map(GetTeamAlertRoutingResponseDataMembersFromJSON)),
    'groups': ((json['groups'] as Array<any>).map(UpdateTeamAlertRoutingResponseDataGroupsFromJSON)),
  };
}

export function UpdateTeamAlertRoutingResponseDataToJSON(value?: UpdateTeamAlertRoutingResponseData | null): any {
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
    'groups': ((value.groups as Array<any>).map(UpdateTeamAlertRoutingResponseDataGroupsToJSON)),
  };
}

