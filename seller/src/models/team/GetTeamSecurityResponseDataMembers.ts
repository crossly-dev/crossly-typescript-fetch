import { exists, mapValues } from '../../runtime.ts';
export interface GetTeamSecurityResponseDataMembers {
  id: string;
  memberUserId: string;
  name: string;
  email?: string | null;
  /**
   * Null = Atlas could not be asked just now.
   */
  hasSecondFactor?: boolean | null;
}

export function GetTeamSecurityResponseDataMembersFromJSON(json: any): GetTeamSecurityResponseDataMembers {
  return GetTeamSecurityResponseDataMembersFromJSONTyped(json, false);
}

export function GetTeamSecurityResponseDataMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamSecurityResponseDataMembers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'memberUserId': json['memberUserId'],
    'name': json['name'],
    'email': !exists(json, 'email') ? undefined : json['email'],
    'hasSecondFactor': !exists(json, 'hasSecondFactor') ? undefined : json['hasSecondFactor'],
  };
}

export function GetTeamSecurityResponseDataMembersToJSON(value?: GetTeamSecurityResponseDataMembers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'memberUserId': value.memberUserId,
    'name': value.name,
    'email': value.email,
    'hasSecondFactor': value.hasSecondFactor,
  };
}

