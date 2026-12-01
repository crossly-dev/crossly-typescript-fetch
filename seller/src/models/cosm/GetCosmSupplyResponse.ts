import { exists, mapValues } from '../../runtime.ts';
import {
  GetCosmSupplyResponseData,
  GetCosmSupplyResponseDataFromJSON,
  GetCosmSupplyResponseDataFromJSONTyped,
  GetCosmSupplyResponseDataToJSON,
} from './GetCosmSupplyResponseData.ts';

export interface GetCosmSupplyResponse {
  data: GetCosmSupplyResponseData;
}

export function GetCosmSupplyResponseFromJSON(json: any): GetCosmSupplyResponse {
  return GetCosmSupplyResponseFromJSONTyped(json, false);
}

export function GetCosmSupplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmSupplyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCosmSupplyResponseDataFromJSON(json['data']),
  };
}

export function GetCosmSupplyResponseToJSON(value?: GetCosmSupplyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCosmSupplyResponseDataToJSON(value.data),
  };
}

