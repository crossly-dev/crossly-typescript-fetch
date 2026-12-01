import { exists, mapValues } from '../../runtime.ts';
import {
  GetHubCapabilityResponseData,
  GetHubCapabilityResponseDataFromJSON,
  GetHubCapabilityResponseDataFromJSONTyped,
  GetHubCapabilityResponseDataToJSON,
} from './GetHubCapabilityResponseData.ts';

export interface GetHubCapabilityResponse {
  data: GetHubCapabilityResponseData;
}

export function GetHubCapabilityResponseFromJSON(json: any): GetHubCapabilityResponse {
  return GetHubCapabilityResponseFromJSONTyped(json, false);
}

export function GetHubCapabilityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHubCapabilityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetHubCapabilityResponseDataFromJSON(json['data']),
  };
}

export function GetHubCapabilityResponseToJSON(value?: GetHubCapabilityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetHubCapabilityResponseDataToJSON(value.data),
  };
}

