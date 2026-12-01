import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldEconomyResponseData,
  GetWorldEconomyResponseDataFromJSON,
  GetWorldEconomyResponseDataFromJSONTyped,
  GetWorldEconomyResponseDataToJSON,
} from './GetWorldEconomyResponseData.ts';

export interface GetWorldEconomyResponse {
  data: GetWorldEconomyResponseData;
}

export function GetWorldEconomyResponseFromJSON(json: any): GetWorldEconomyResponse {
  return GetWorldEconomyResponseFromJSONTyped(json, false);
}

export function GetWorldEconomyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEconomyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldEconomyResponseDataFromJSON(json['data']),
  };
}

export function GetWorldEconomyResponseToJSON(value?: GetWorldEconomyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldEconomyResponseDataToJSON(value.data),
  };
}

