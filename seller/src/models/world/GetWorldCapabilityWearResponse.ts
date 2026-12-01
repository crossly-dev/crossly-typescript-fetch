import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldCapabilityWearResponseData,
  GetWorldCapabilityWearResponseDataFromJSON,
  GetWorldCapabilityWearResponseDataFromJSONTyped,
  GetWorldCapabilityWearResponseDataToJSON,
} from './GetWorldCapabilityWearResponseData.ts';

export interface GetWorldCapabilityWearResponse {
  data: GetWorldCapabilityWearResponseData;
}

export function GetWorldCapabilityWearResponseFromJSON(json: any): GetWorldCapabilityWearResponse {
  return GetWorldCapabilityWearResponseFromJSONTyped(json, false);
}

export function GetWorldCapabilityWearResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCapabilityWearResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldCapabilityWearResponseDataFromJSON(json['data']),
  };
}

export function GetWorldCapabilityWearResponseToJSON(value?: GetWorldCapabilityWearResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldCapabilityWearResponseDataToJSON(value.data),
  };
}

