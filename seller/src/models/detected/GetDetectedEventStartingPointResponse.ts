import { exists, mapValues } from '../../runtime.ts';
import {
  GetDetectedEventStartingPointResponseData,
  GetDetectedEventStartingPointResponseDataFromJSON,
  GetDetectedEventStartingPointResponseDataFromJSONTyped,
  GetDetectedEventStartingPointResponseDataToJSON,
} from './GetDetectedEventStartingPointResponseData.ts';

export interface GetDetectedEventStartingPointResponse {
  data: GetDetectedEventStartingPointResponseData;
}

export function GetDetectedEventStartingPointResponseFromJSON(json: any): GetDetectedEventStartingPointResponse {
  return GetDetectedEventStartingPointResponseFromJSONTyped(json, false);
}

export function GetDetectedEventStartingPointResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDetectedEventStartingPointResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetDetectedEventStartingPointResponseDataFromJSON(json['data']),
  };
}

export function GetDetectedEventStartingPointResponseToJSON(value?: GetDetectedEventStartingPointResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDetectedEventStartingPointResponseDataToJSON(value.data),
  };
}

