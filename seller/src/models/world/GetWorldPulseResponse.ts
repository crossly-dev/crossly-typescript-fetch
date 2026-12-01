import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPulseResponseData,
  GetWorldPulseResponseDataFromJSON,
  GetWorldPulseResponseDataFromJSONTyped,
  GetWorldPulseResponseDataToJSON,
} from './GetWorldPulseResponseData.ts';

export interface GetWorldPulseResponse {
  data: GetWorldPulseResponseData;
}

export function GetWorldPulseResponseFromJSON(json: any): GetWorldPulseResponse {
  return GetWorldPulseResponseFromJSONTyped(json, false);
}

export function GetWorldPulseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPulseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldPulseResponseDataFromJSON(json['data']),
  };
}

export function GetWorldPulseResponseToJSON(value?: GetWorldPulseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldPulseResponseDataToJSON(value.data),
  };
}

