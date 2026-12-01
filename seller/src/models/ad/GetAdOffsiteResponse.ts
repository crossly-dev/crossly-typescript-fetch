import { exists, mapValues } from '../../runtime.ts';
import {
  GetAdOffsiteResponseData,
  GetAdOffsiteResponseDataFromJSON,
  GetAdOffsiteResponseDataFromJSONTyped,
  GetAdOffsiteResponseDataToJSON,
} from './GetAdOffsiteResponseData.ts';

export interface GetAdOffsiteResponse {
  data: GetAdOffsiteResponseData;
}

export function GetAdOffsiteResponseFromJSON(json: any): GetAdOffsiteResponse {
  return GetAdOffsiteResponseFromJSONTyped(json, false);
}

export function GetAdOffsiteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAdOffsiteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAdOffsiteResponseDataFromJSON(json['data']),
  };
}

export function GetAdOffsiteResponseToJSON(value?: GetAdOffsiteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAdOffsiteResponseDataToJSON(value.data),
  };
}

