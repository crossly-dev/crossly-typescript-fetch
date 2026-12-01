import { exists, mapValues } from '../../runtime.ts';
import {
  GetTeamSecurityResponseDataMembers,
  GetTeamSecurityResponseDataMembersFromJSON,
  GetTeamSecurityResponseDataMembersFromJSONTyped,
  GetTeamSecurityResponseDataMembersToJSON,
} from './GetTeamSecurityResponseDataMembers.ts';

export interface GetTeamSecurityResponseData {
  requireTwoFactor: boolean;
  /**
   * Teammates and whether each has a second factor (who the rule stops).
   */
  members: Array<GetTeamSecurityResponseDataMembers>;
  /**
   * How many of them it stops now (no second factor).
   */
  membersWithoutSecondFactor: number;
}

export function GetTeamSecurityResponseDataFromJSON(json: any): GetTeamSecurityResponseData {
  return GetTeamSecurityResponseDataFromJSONTyped(json, false);
}

export function GetTeamSecurityResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamSecurityResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'requireTwoFactor': json['requireTwoFactor'],
    'members': ((json['members'] as Array<any>).map(GetTeamSecurityResponseDataMembersFromJSON)),
    'membersWithoutSecondFactor': json['membersWithoutSecondFactor'],
  };
}

export function GetTeamSecurityResponseDataToJSON(value?: GetTeamSecurityResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'requireTwoFactor': value.requireTwoFactor,
    'members': ((value.members as Array<any>).map(GetTeamSecurityResponseDataMembersToJSON)),
    'membersWithoutSecondFactor': value.membersWithoutSecondFactor,
  };
}

