import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldSpaceEventRsvpRequest,
  CreateWorldSpaceEventRsvpRequestFromJSON,
  CreateWorldSpaceEventRsvpRequestFromJSONTyped,
  CreateWorldSpaceEventRsvpRequestToJSON,
} from './CreateWorldSpaceEventRsvpRequest.ts';

export interface CreateWorldSpaceEventRsvpResponse {
  data: CreateWorldSpaceEventRsvpRequest;
}

export function CreateWorldSpaceEventRsvpResponseFromJSON(json: any): CreateWorldSpaceEventRsvpResponse {
  return CreateWorldSpaceEventRsvpResponseFromJSONTyped(json, false);
}

export function CreateWorldSpaceEventRsvpResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceEventRsvpResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldSpaceEventRsvpRequestFromJSON(json['data']),
  };
}

export function CreateWorldSpaceEventRsvpResponseToJSON(value?: CreateWorldSpaceEventRsvpResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldSpaceEventRsvpRequestToJSON(value.data),
  };
}

