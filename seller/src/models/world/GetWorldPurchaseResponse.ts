import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPurchaseResponseData,
  GetWorldPurchaseResponseDataFromJSON,
  GetWorldPurchaseResponseDataFromJSONTyped,
  GetWorldPurchaseResponseDataToJSON,
} from './GetWorldPurchaseResponseData.ts';

export interface GetWorldPurchaseResponse {
  data: GetWorldPurchaseResponseData;
}

export function GetWorldPurchaseResponseFromJSON(json: any): GetWorldPurchaseResponse {
  return GetWorldPurchaseResponseFromJSONTyped(json, false);
}

export function GetWorldPurchaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPurchaseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldPurchaseResponseDataFromJSON(json['data']),
  };
}

export function GetWorldPurchaseResponseToJSON(value?: GetWorldPurchaseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldPurchaseResponseDataToJSON(value.data),
  };
}

