import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldConventionStatusRequest,
  UpdateWorldConventionStatusRequestFromJSON,
  UpdateWorldConventionStatusRequestFromJSONTyped,
  UpdateWorldConventionStatusRequestToJSON,
} from './UpdateWorldConventionStatusRequest.ts';

export interface UpdateWorldConventionStatusResponse {
  data: UpdateWorldConventionStatusRequest;
}

export function UpdateWorldConventionStatusResponseFromJSON(json: any): UpdateWorldConventionStatusResponse {
  return UpdateWorldConventionStatusResponseFromJSONTyped(json, false);
}

export function UpdateWorldConventionStatusResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldConventionStatusResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldConventionStatusRequestFromJSON(json['data']),
  };
}

export function UpdateWorldConventionStatusResponseToJSON(value?: UpdateWorldConventionStatusResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldConventionStatusRequestToJSON(value.data),
  };
}

