import { exists, mapValues } from '../../runtime.ts';
export interface CreateTeamRevokeRequest {
  invitationId?: string;
  memberId?: string;
}

export function CreateTeamRevokeRequestFromJSON(json: any): CreateTeamRevokeRequest {
  return CreateTeamRevokeRequestFromJSONTyped(json, false);
}

export function CreateTeamRevokeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamRevokeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'invitationId': !exists(json, 'invitationId') ? undefined : json['invitationId'],
    'memberId': !exists(json, 'memberId') ? undefined : json['memberId'],
  };
}

export function CreateTeamRevokeRequestToJSON(value?: CreateTeamRevokeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'invitationId': value.invitationId,
    'memberId': value.memberId,
  };
}

