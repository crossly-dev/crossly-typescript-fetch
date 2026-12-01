import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldSpaceCanHostResponseData,
  GetWorldSpaceCanHostResponseDataFromJSON,
  GetWorldSpaceCanHostResponseDataFromJSONTyped,
  GetWorldSpaceCanHostResponseDataToJSON,
} from './GetWorldSpaceCanHostResponseData.ts';

export interface GetWorldSpaceCanHostResponse {
  data: GetWorldSpaceCanHostResponseData;
}

export function GetWorldSpaceCanHostResponseFromJSON(json: any): GetWorldSpaceCanHostResponse {
  return GetWorldSpaceCanHostResponseFromJSONTyped(json, false);
}

export function GetWorldSpaceCanHostResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSpaceCanHostResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldSpaceCanHostResponseDataFromJSON(json['data']),
  };
}

export function GetWorldSpaceCanHostResponseToJSON(value?: GetWorldSpaceCanHostResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldSpaceCanHostResponseDataToJSON(value.data),
  };
}

