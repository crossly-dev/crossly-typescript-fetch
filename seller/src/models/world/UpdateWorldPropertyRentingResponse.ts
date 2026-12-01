import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldPropertyRentingRequest,
  UpdateWorldPropertyRentingRequestFromJSON,
  UpdateWorldPropertyRentingRequestFromJSONTyped,
  UpdateWorldPropertyRentingRequestToJSON,
} from './UpdateWorldPropertyRentingRequest.ts';

export interface UpdateWorldPropertyRentingResponse {
  data: UpdateWorldPropertyRentingRequest;
}

export function UpdateWorldPropertyRentingResponseFromJSON(json: any): UpdateWorldPropertyRentingResponse {
  return UpdateWorldPropertyRentingResponseFromJSONTyped(json, false);
}

export function UpdateWorldPropertyRentingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldPropertyRentingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldPropertyRentingRequestFromJSON(json['data']),
  };
}

export function UpdateWorldPropertyRentingResponseToJSON(value?: UpdateWorldPropertyRentingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldPropertyRentingRequestToJSON(value.data),
  };
}

