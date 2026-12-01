import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldSpaceResponseData,
  GetWorldSpaceResponseDataFromJSON,
  GetWorldSpaceResponseDataFromJSONTyped,
  GetWorldSpaceResponseDataToJSON,
} from './GetWorldSpaceResponseData.ts';

export interface GetWorldSpaceResponse {
  data: GetWorldSpaceResponseData;
}

export function GetWorldSpaceResponseFromJSON(json: any): GetWorldSpaceResponse {
  return GetWorldSpaceResponseFromJSONTyped(json, false);
}

export function GetWorldSpaceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSpaceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldSpaceResponseDataFromJSON(json['data']),
  };
}

export function GetWorldSpaceResponseToJSON(value?: GetWorldSpaceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldSpaceResponseDataToJSON(value.data),
  };
}

