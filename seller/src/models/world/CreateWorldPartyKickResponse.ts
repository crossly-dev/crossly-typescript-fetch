import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldPartyKickResponseData,
  CreateWorldPartyKickResponseDataFromJSON,
  CreateWorldPartyKickResponseDataFromJSONTyped,
  CreateWorldPartyKickResponseDataToJSON,
} from './CreateWorldPartyKickResponseData.ts';

export interface CreateWorldPartyKickResponse {
  data: CreateWorldPartyKickResponseData;
}

export function CreateWorldPartyKickResponseFromJSON(json: any): CreateWorldPartyKickResponse {
  return CreateWorldPartyKickResponseFromJSONTyped(json, false);
}

export function CreateWorldPartyKickResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyKickResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldPartyKickResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldPartyKickResponseToJSON(value?: CreateWorldPartyKickResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldPartyKickResponseDataToJSON(value.data),
  };
}

