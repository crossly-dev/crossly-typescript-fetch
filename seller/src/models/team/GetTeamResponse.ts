import { exists, mapValues } from '../../runtime.ts';
import {
  GetTeamResponseInvitations,
  GetTeamResponseInvitationsFromJSON,
  GetTeamResponseInvitationsFromJSONTyped,
  GetTeamResponseInvitationsToJSON,
} from './GetTeamResponseInvitations.ts';
import {
  GetTeamResponseMembers,
  GetTeamResponseMembersFromJSON,
  GetTeamResponseMembersFromJSONTyped,
  GetTeamResponseMembersToJSON,
} from './GetTeamResponseMembers.ts';

export interface GetTeamResponse {
  invitations: Array<GetTeamResponseInvitations>;
  members: Array<GetTeamResponseMembers>;
}

export function GetTeamResponseFromJSON(json: any): GetTeamResponse {
  return GetTeamResponseFromJSONTyped(json, false);
}

export function GetTeamResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'invitations': ((json['invitations'] as Array<any>).map(GetTeamResponseInvitationsFromJSON)),
    'members': ((json['members'] as Array<any>).map(GetTeamResponseMembersFromJSON)),
  };
}

export function GetTeamResponseToJSON(value?: GetTeamResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'invitations': ((value.invitations as Array<any>).map(GetTeamResponseInvitationsToJSON)),
    'members': ((value.members as Array<any>).map(GetTeamResponseMembersToJSON)),
  };
}

