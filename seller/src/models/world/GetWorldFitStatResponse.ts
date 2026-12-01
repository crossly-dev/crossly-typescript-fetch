import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldFitStatResponseData,
  GetWorldFitStatResponseDataFromJSON,
  GetWorldFitStatResponseDataFromJSONTyped,
  GetWorldFitStatResponseDataToJSON,
} from './GetWorldFitStatResponseData.ts';

export interface GetWorldFitStatResponse {
  data: GetWorldFitStatResponseData;
}

export function GetWorldFitStatResponseFromJSON(json: any): GetWorldFitStatResponse {
  return GetWorldFitStatResponseFromJSONTyped(json, false);
}

export function GetWorldFitStatResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldFitStatResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldFitStatResponseDataFromJSON(json['data']),
  };
}

export function GetWorldFitStatResponseToJSON(value?: GetWorldFitStatResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldFitStatResponseDataToJSON(value.data),
  };
}

