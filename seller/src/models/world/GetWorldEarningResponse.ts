import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldEarningResponseData,
  GetWorldEarningResponseDataFromJSON,
  GetWorldEarningResponseDataFromJSONTyped,
  GetWorldEarningResponseDataToJSON,
} from './GetWorldEarningResponseData.ts';

export interface GetWorldEarningResponse {
  data: GetWorldEarningResponseData;
}

export function GetWorldEarningResponseFromJSON(json: any): GetWorldEarningResponse {
  return GetWorldEarningResponseFromJSONTyped(json, false);
}

export function GetWorldEarningResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEarningResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldEarningResponseDataFromJSON(json['data']),
  };
}

export function GetWorldEarningResponseToJSON(value?: GetWorldEarningResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldEarningResponseDataToJSON(value.data),
  };
}

