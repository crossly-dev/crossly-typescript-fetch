import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldStandResponseData,
  GetWorldStandResponseDataFromJSON,
  GetWorldStandResponseDataFromJSONTyped,
  GetWorldStandResponseDataToJSON,
} from './GetWorldStandResponseData.ts';

export interface GetWorldStandResponse {
  data: GetWorldStandResponseData;
}

export function GetWorldStandResponseFromJSON(json: any): GetWorldStandResponse {
  return GetWorldStandResponseFromJSONTyped(json, false);
}

export function GetWorldStandResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStandResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldStandResponseDataFromJSON(json['data']),
  };
}

export function GetWorldStandResponseToJSON(value?: GetWorldStandResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldStandResponseDataToJSON(value.data),
  };
}

