import { exists, mapValues } from '../../runtime.ts';
export interface GetTeamAlertRoutingResponseDataMembers {
  userId: string;
  name: string;
  email?: string | null;
}

export function GetTeamAlertRoutingResponseDataMembersFromJSON(json: any): GetTeamAlertRoutingResponseDataMembers {
  return GetTeamAlertRoutingResponseDataMembersFromJSONTyped(json, false);
}

export function GetTeamAlertRoutingResponseDataMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamAlertRoutingResponseDataMembers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'name': json['name'],
    'email': !exists(json, 'email') ? undefined : json['email'],
  };
}

export function GetTeamAlertRoutingResponseDataMembersToJSON(value?: GetTeamAlertRoutingResponseDataMembers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'name': value.name,
    'email': value.email,
  };
}

