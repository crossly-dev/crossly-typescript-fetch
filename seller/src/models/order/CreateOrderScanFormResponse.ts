import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOrderScanFormResponseData,
  CreateOrderScanFormResponseDataFromJSON,
  CreateOrderScanFormResponseDataFromJSONTyped,
  CreateOrderScanFormResponseDataToJSON,
} from './CreateOrderScanFormResponseData.ts';

export interface CreateOrderScanFormResponse {
  data: CreateOrderScanFormResponseData;
}

export function CreateOrderScanFormResponseFromJSON(json: any): CreateOrderScanFormResponse {
  return CreateOrderScanFormResponseFromJSONTyped(json, false);
}

export function CreateOrderScanFormResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderScanFormResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateOrderScanFormResponseDataFromJSON(json['data']),
  };
}

export function CreateOrderScanFormResponseToJSON(value?: CreateOrderScanFormResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateOrderScanFormResponseDataToJSON(value.data),
  };
}

