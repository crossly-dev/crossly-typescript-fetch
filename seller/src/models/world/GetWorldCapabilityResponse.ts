import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldCapabilityResponseData,
  GetWorldCapabilityResponseDataFromJSON,
  GetWorldCapabilityResponseDataFromJSONTyped,
  GetWorldCapabilityResponseDataToJSON,
} from './GetWorldCapabilityResponseData.ts';

export interface GetWorldCapabilityResponse {
  data: GetWorldCapabilityResponseData;
}

export function GetWorldCapabilityResponseFromJSON(json: any): GetWorldCapabilityResponse {
  return GetWorldCapabilityResponseFromJSONTyped(json, false);
}

export function GetWorldCapabilityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCapabilityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldCapabilityResponseDataFromJSON(json['data']),
  };
}

export function GetWorldCapabilityResponseToJSON(value?: GetWorldCapabilityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldCapabilityResponseDataToJSON(value.data),
  };
}

