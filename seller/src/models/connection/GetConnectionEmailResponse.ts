import { exists, mapValues } from '../../runtime.ts';
import {
  GetConnectionEmailResponseData,
  GetConnectionEmailResponseDataFromJSON,
  GetConnectionEmailResponseDataFromJSONTyped,
  GetConnectionEmailResponseDataToJSON,
} from './GetConnectionEmailResponseData.ts';

export interface GetConnectionEmailResponse {
  data: GetConnectionEmailResponseData;
}

export function GetConnectionEmailResponseFromJSON(json: any): GetConnectionEmailResponse {
  return GetConnectionEmailResponseFromJSONTyped(json, false);
}

export function GetConnectionEmailResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionEmailResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetConnectionEmailResponseDataFromJSON(json['data']),
  };
}

export function GetConnectionEmailResponseToJSON(value?: GetConnectionEmailResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetConnectionEmailResponseDataToJSON(value.data),
  };
}

