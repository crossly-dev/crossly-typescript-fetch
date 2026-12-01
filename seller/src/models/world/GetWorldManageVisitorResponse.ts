import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldManageVisitorResponseData,
  GetWorldManageVisitorResponseDataFromJSON,
  GetWorldManageVisitorResponseDataFromJSONTyped,
  GetWorldManageVisitorResponseDataToJSON,
} from './GetWorldManageVisitorResponseData.ts';

export interface GetWorldManageVisitorResponse {
  data: GetWorldManageVisitorResponseData;
}

export function GetWorldManageVisitorResponseFromJSON(json: any): GetWorldManageVisitorResponse {
  return GetWorldManageVisitorResponseFromJSONTyped(json, false);
}

export function GetWorldManageVisitorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageVisitorResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldManageVisitorResponseDataFromJSON(json['data']),
  };
}

export function GetWorldManageVisitorResponseToJSON(value?: GetWorldManageVisitorResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldManageVisitorResponseDataToJSON(value.data),
  };
}

