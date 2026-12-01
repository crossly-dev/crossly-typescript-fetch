import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldParentalInviteResponseData,
  CreateWorldParentalInviteResponseDataFromJSON,
  CreateWorldParentalInviteResponseDataFromJSONTyped,
  CreateWorldParentalInviteResponseDataToJSON,
} from './CreateWorldParentalInviteResponseData.ts';

export interface CreateWorldParentalInviteResponse {
  data: CreateWorldParentalInviteResponseData;
}

export function CreateWorldParentalInviteResponseFromJSON(json: any): CreateWorldParentalInviteResponse {
  return CreateWorldParentalInviteResponseFromJSONTyped(json, false);
}

export function CreateWorldParentalInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldParentalInviteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldParentalInviteResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldParentalInviteResponseToJSON(value?: CreateWorldParentalInviteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldParentalInviteResponseDataToJSON(value.data),
  };
}

