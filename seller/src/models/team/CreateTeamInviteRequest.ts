import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTeamMemberStoreRequest,
  CreateTeamMemberStoreRequestFromJSON,
  CreateTeamMemberStoreRequestFromJSONTyped,
  CreateTeamMemberStoreRequestToJSON,
} from './CreateTeamMemberStoreRequest.ts';

export interface CreateTeamInviteRequest {
  inviteeEmail: string;
  stores: Array<CreateTeamMemberStoreRequest>;
}

export function CreateTeamInviteRequestFromJSON(json: any): CreateTeamInviteRequest {
  return CreateTeamInviteRequestFromJSONTyped(json, false);
}

export function CreateTeamInviteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamInviteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inviteeEmail': json['inviteeEmail'],
    'stores': ((json['stores'] as Array<any>).map(CreateTeamMemberStoreRequestFromJSON)),
  };
}

export function CreateTeamInviteRequestToJSON(value?: CreateTeamInviteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inviteeEmail': value.inviteeEmail,
    'stores': ((value.stores as Array<any>).map(CreateTeamMemberStoreRequestToJSON)),
  };
}

