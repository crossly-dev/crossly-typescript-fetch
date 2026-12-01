import { exists, mapValues } from '../../runtime.ts';
import {
  GetTcgMatchResponseData,
  GetTcgMatchResponseDataFromJSON,
  GetTcgMatchResponseDataFromJSONTyped,
  GetTcgMatchResponseDataToJSON,
} from './GetTcgMatchResponseData.ts';

export interface GetTcgMatchResponse {
  data: GetTcgMatchResponseData;
}

export function GetTcgMatchResponseFromJSON(json: any): GetTcgMatchResponse {
  return GetTcgMatchResponseFromJSONTyped(json, false);
}

export function GetTcgMatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgMatchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetTcgMatchResponseDataFromJSON(json['data']),
  };
}

export function GetTcgMatchResponseToJSON(value?: GetTcgMatchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetTcgMatchResponseDataToJSON(value.data),
  };
}

