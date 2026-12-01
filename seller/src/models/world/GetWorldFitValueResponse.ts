import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldFitValueResponseData,
  GetWorldFitValueResponseDataFromJSON,
  GetWorldFitValueResponseDataFromJSONTyped,
  GetWorldFitValueResponseDataToJSON,
} from './GetWorldFitValueResponseData.ts';

export interface GetWorldFitValueResponse {
  data: GetWorldFitValueResponseData;
}

export function GetWorldFitValueResponseFromJSON(json: any): GetWorldFitValueResponse {
  return GetWorldFitValueResponseFromJSONTyped(json, false);
}

export function GetWorldFitValueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldFitValueResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldFitValueResponseDataFromJSON(json['data']),
  };
}

export function GetWorldFitValueResponseToJSON(value?: GetWorldFitValueResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldFitValueResponseDataToJSON(value.data),
  };
}

