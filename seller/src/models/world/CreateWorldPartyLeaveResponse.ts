import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldPartyLeaveResponseData,
  CreateWorldPartyLeaveResponseDataFromJSON,
  CreateWorldPartyLeaveResponseDataFromJSONTyped,
  CreateWorldPartyLeaveResponseDataToJSON,
} from './CreateWorldPartyLeaveResponseData.ts';

export interface CreateWorldPartyLeaveResponse {
  data: CreateWorldPartyLeaveResponseData;
}

export function CreateWorldPartyLeaveResponseFromJSON(json: any): CreateWorldPartyLeaveResponse {
  return CreateWorldPartyLeaveResponseFromJSONTyped(json, false);
}

export function CreateWorldPartyLeaveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyLeaveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldPartyLeaveResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldPartyLeaveResponseToJSON(value?: CreateWorldPartyLeaveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldPartyLeaveResponseDataToJSON(value.data),
  };
}

