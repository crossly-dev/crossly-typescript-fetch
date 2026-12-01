import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldPartyLeaderResponseData,
  CreateWorldPartyLeaderResponseDataFromJSON,
  CreateWorldPartyLeaderResponseDataFromJSONTyped,
  CreateWorldPartyLeaderResponseDataToJSON,
} from './CreateWorldPartyLeaderResponseData.ts';

export interface CreateWorldPartyLeaderResponse {
  data: CreateWorldPartyLeaderResponseData;
}

export function CreateWorldPartyLeaderResponseFromJSON(json: any): CreateWorldPartyLeaderResponse {
  return CreateWorldPartyLeaderResponseFromJSONTyped(json, false);
}

export function CreateWorldPartyLeaderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyLeaderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldPartyLeaderResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldPartyLeaderResponseToJSON(value?: CreateWorldPartyLeaderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldPartyLeaderResponseDataToJSON(value.data),
  };
}

