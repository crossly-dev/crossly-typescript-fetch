import { exists, mapValues } from '../../runtime.ts';
export interface CreateTeamRoleResponseDataFailed {
  memberId: string;
  storefrontId?: string | null;
  message: string;
}

export function CreateTeamRoleResponseDataFailedFromJSON(json: any): CreateTeamRoleResponseDataFailed {
  return CreateTeamRoleResponseDataFailedFromJSONTyped(json, false);
}

export function CreateTeamRoleResponseDataFailedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamRoleResponseDataFailed {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'memberId': json['memberId'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'message': json['message'],
  };
}

export function CreateTeamRoleResponseDataFailedToJSON(value?: CreateTeamRoleResponseDataFailed | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'memberId': value.memberId,
    'storefrontId': value.storefrontId,
    'message': value.message,
  };
}

