import { exists, mapValues } from '../../runtime.ts';
import {
  GetLocationContentResponseData,
  GetLocationContentResponseDataFromJSON,
  GetLocationContentResponseDataFromJSONTyped,
  GetLocationContentResponseDataToJSON,
} from './GetLocationContentResponseData.ts';

export interface GetLocationContentResponse {
  data: GetLocationContentResponseData;
}

export function GetLocationContentResponseFromJSON(json: any): GetLocationContentResponse {
  return GetLocationContentResponseFromJSONTyped(json, false);
}

export function GetLocationContentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLocationContentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetLocationContentResponseDataFromJSON(json['data']),
  };
}

export function GetLocationContentResponseToJSON(value?: GetLocationContentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetLocationContentResponseDataToJSON(value.data),
  };
}

