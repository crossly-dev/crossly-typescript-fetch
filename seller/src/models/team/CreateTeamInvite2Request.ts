import { exists, mapValues } from '../../runtime.ts';
export interface CreateTeamInvite2Request {
  inviteeEmail: string;
  scopes: Array<string>;
  role?: CreateTeamInvite2RequestRoleEnum;
}

export enum CreateTeamInvite2RequestRoleEnum {
  Va = 'va',
  Admin = 'admin'
}

export function CreateTeamInvite2RequestFromJSON(json: any): CreateTeamInvite2Request {
  return CreateTeamInvite2RequestFromJSONTyped(json, false);
}

export function CreateTeamInvite2RequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamInvite2Request {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inviteeEmail': json['inviteeEmail'],
    'scopes': json['scopes'],
    'role': !exists(json, 'role') ? undefined : json['role'],
  };
}

export function CreateTeamInvite2RequestToJSON(value?: CreateTeamInvite2Request | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inviteeEmail': value.inviteeEmail,
    'scopes': value.scopes,
    'role': value.role,
  };
}

