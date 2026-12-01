import { exists, mapValues } from '../../runtime.ts';
import {
  GetRentalInventoryResponseData,
  GetRentalInventoryResponseDataFromJSON,
  GetRentalInventoryResponseDataFromJSONTyped,
  GetRentalInventoryResponseDataToJSON,
} from './GetRentalInventoryResponseData.ts';

export interface GetRentalInventoryResponse {
  data: GetRentalInventoryResponseData;
}

export function GetRentalInventoryResponseFromJSON(json: any): GetRentalInventoryResponse {
  return GetRentalInventoryResponseFromJSONTyped(json, false);
}

export function GetRentalInventoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalInventoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetRentalInventoryResponseDataFromJSON(json['data']),
  };
}

export function GetRentalInventoryResponseToJSON(value?: GetRentalInventoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetRentalInventoryResponseDataToJSON(value.data),
  };
}

