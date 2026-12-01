import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTeamInviteResponseData,
  CreateTeamInviteResponseDataFromJSON,
  CreateTeamInviteResponseDataFromJSONTyped,
  CreateTeamInviteResponseDataToJSON,
} from './CreateTeamInviteResponseData.ts';

export interface CreateTeamInviteResponse {
  data: CreateTeamInviteResponseData;
}

export function CreateTeamInviteResponseFromJSON(json: any): CreateTeamInviteResponse {
  return CreateTeamInviteResponseFromJSONTyped(json, false);
}

export function CreateTeamInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamInviteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateTeamInviteResponseDataFromJSON(json['data']),
  };
}

export function CreateTeamInviteResponseToJSON(value?: CreateTeamInviteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateTeamInviteResponseDataToJSON(value.data),
  };
}

