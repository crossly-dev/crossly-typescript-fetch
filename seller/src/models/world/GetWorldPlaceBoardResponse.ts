import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPlaceBoardResponseData,
  GetWorldPlaceBoardResponseDataFromJSON,
  GetWorldPlaceBoardResponseDataFromJSONTyped,
  GetWorldPlaceBoardResponseDataToJSON,
} from './GetWorldPlaceBoardResponseData.ts';

export interface GetWorldPlaceBoardResponse {
  data: GetWorldPlaceBoardResponseData;
}

export function GetWorldPlaceBoardResponseFromJSON(json: any): GetWorldPlaceBoardResponse {
  return GetWorldPlaceBoardResponseFromJSONTyped(json, false);
}

export function GetWorldPlaceBoardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceBoardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldPlaceBoardResponseDataFromJSON(json['data']),
  };
}

export function GetWorldPlaceBoardResponseToJSON(value?: GetWorldPlaceBoardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldPlaceBoardResponseDataToJSON(value.data),
  };
}

