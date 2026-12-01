import { exists, mapValues } from '../../runtime.ts';
import {
  CreateInboxCannedResponseResponseCannedResponse,
  CreateInboxCannedResponseResponseCannedResponseFromJSON,
  CreateInboxCannedResponseResponseCannedResponseFromJSONTyped,
  CreateInboxCannedResponseResponseCannedResponseToJSON,
} from './CreateInboxCannedResponseResponseCannedResponse.ts';

export interface GetInboxCannedResponseResponse {
  cannedResponses: Array<CreateInboxCannedResponseResponseCannedResponse>;
}

export function GetInboxCannedResponseResponseFromJSON(json: any): GetInboxCannedResponseResponse {
  return GetInboxCannedResponseResponseFromJSONTyped(json, false);
}

export function GetInboxCannedResponseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxCannedResponseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cannedResponses': ((json['cannedResponses'] as Array<any>).map(CreateInboxCannedResponseResponseCannedResponseFromJSON)),
  };
}

export function GetInboxCannedResponseResponseToJSON(value?: GetInboxCannedResponseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cannedResponses': ((value.cannedResponses as Array<any>).map(CreateInboxCannedResponseResponseCannedResponseToJSON)),
  };
}

