import { exists, mapValues } from '../../runtime.ts';
import {
  CreateInboxCannedResponseResponseCannedResponse,
  CreateInboxCannedResponseResponseCannedResponseFromJSON,
  CreateInboxCannedResponseResponseCannedResponseFromJSONTyped,
  CreateInboxCannedResponseResponseCannedResponseToJSON,
} from './CreateInboxCannedResponseResponseCannedResponse.ts';

export interface CreateInboxCannedResponseResponse {
  cannedResponse: CreateInboxCannedResponseResponseCannedResponse;
}

export function CreateInboxCannedResponseResponseFromJSON(json: any): CreateInboxCannedResponseResponse {
  return CreateInboxCannedResponseResponseFromJSONTyped(json, false);
}

export function CreateInboxCannedResponseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxCannedResponseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cannedResponse': CreateInboxCannedResponseResponseCannedResponseFromJSON(json['cannedResponse']),
  };
}

export function CreateInboxCannedResponseResponseToJSON(value?: CreateInboxCannedResponseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cannedResponse': CreateInboxCannedResponseResponseCannedResponseToJSON(value.cannedResponse),
  };
}

