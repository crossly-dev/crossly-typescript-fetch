import { exists, mapValues } from '../../runtime.ts';
import {
  DetectedEventEventResponseData,
  DetectedEventEventResponseDataFromJSON,
  DetectedEventEventResponseDataFromJSONTyped,
  DetectedEventEventResponseDataToJSON,
} from './DetectedEventEventResponseData.ts';

export interface DetectedEventEventResponse {
  data: DetectedEventEventResponseData;
}

export function DetectedEventEventResponseFromJSON(json: any): DetectedEventEventResponse {
  return DetectedEventEventResponseFromJSONTyped(json, false);
}

export function DetectedEventEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DetectedEventEventResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DetectedEventEventResponseDataFromJSON(json['data']),
  };
}

export function DetectedEventEventResponseToJSON(value?: DetectedEventEventResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DetectedEventEventResponseDataToJSON(value.data),
  };
}

