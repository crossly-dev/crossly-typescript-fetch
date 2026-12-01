import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldHallResponseData,
  GetWorldHallResponseDataFromJSON,
  GetWorldHallResponseDataFromJSONTyped,
  GetWorldHallResponseDataToJSON,
} from './GetWorldHallResponseData.ts';

export interface GetWorldHallResponse {
  data: GetWorldHallResponseData;
}

export function GetWorldHallResponseFromJSON(json: any): GetWorldHallResponse {
  return GetWorldHallResponseFromJSONTyped(json, false);
}

export function GetWorldHallResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHallResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldHallResponseDataFromJSON(json['data']),
  };
}

export function GetWorldHallResponseToJSON(value?: GetWorldHallResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldHallResponseDataToJSON(value.data),
  };
}

