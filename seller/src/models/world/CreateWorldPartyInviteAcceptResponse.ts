import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldPartyInviteAcceptResponseData,
  CreateWorldPartyInviteAcceptResponseDataFromJSON,
  CreateWorldPartyInviteAcceptResponseDataFromJSONTyped,
  CreateWorldPartyInviteAcceptResponseDataToJSON,
} from './CreateWorldPartyInviteAcceptResponseData.ts';

export interface CreateWorldPartyInviteAcceptResponse {
  data: CreateWorldPartyInviteAcceptResponseData;
}

export function CreateWorldPartyInviteAcceptResponseFromJSON(json: any): CreateWorldPartyInviteAcceptResponse {
  return CreateWorldPartyInviteAcceptResponseFromJSONTyped(json, false);
}

export function CreateWorldPartyInviteAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyInviteAcceptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldPartyInviteAcceptResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldPartyInviteAcceptResponseToJSON(value?: CreateWorldPartyInviteAcceptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldPartyInviteAcceptResponseDataToJSON(value.data),
  };
}

