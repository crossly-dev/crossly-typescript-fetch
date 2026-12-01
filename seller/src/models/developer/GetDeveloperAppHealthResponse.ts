import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeveloperAppHealthResponseData,
  GetDeveloperAppHealthResponseDataFromJSON,
  GetDeveloperAppHealthResponseDataFromJSONTyped,
  GetDeveloperAppHealthResponseDataToJSON,
} from './GetDeveloperAppHealthResponseData.ts';

export interface GetDeveloperAppHealthResponse {
  data: GetDeveloperAppHealthResponseData;
}

export function GetDeveloperAppHealthResponseFromJSON(json: any): GetDeveloperAppHealthResponse {
  return GetDeveloperAppHealthResponseFromJSONTyped(json, false);
}

export function GetDeveloperAppHealthResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppHealthResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetDeveloperAppHealthResponseDataFromJSON(json['data']),
  };
}

export function GetDeveloperAppHealthResponseToJSON(value?: GetDeveloperAppHealthResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDeveloperAppHealthResponseDataToJSON(value.data),
  };
}

