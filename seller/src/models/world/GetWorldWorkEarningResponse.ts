import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldWorkEarningResponseData,
  GetWorldWorkEarningResponseDataFromJSON,
  GetWorldWorkEarningResponseDataFromJSONTyped,
  GetWorldWorkEarningResponseDataToJSON,
} from './GetWorldWorkEarningResponseData.ts';

export interface GetWorldWorkEarningResponse {
  data: GetWorldWorkEarningResponseData;
}

export function GetWorldWorkEarningResponseFromJSON(json: any): GetWorldWorkEarningResponse {
  return GetWorldWorkEarningResponseFromJSONTyped(json, false);
}

export function GetWorldWorkEarningResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkEarningResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldWorkEarningResponseDataFromJSON(json['data']),
  };
}

export function GetWorldWorkEarningResponseToJSON(value?: GetWorldWorkEarningResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldWorkEarningResponseDataToJSON(value.data),
  };
}

