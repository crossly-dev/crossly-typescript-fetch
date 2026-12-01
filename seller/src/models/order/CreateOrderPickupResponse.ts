import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOrderPickupResponseData,
  CreateOrderPickupResponseDataFromJSON,
  CreateOrderPickupResponseDataFromJSONTyped,
  CreateOrderPickupResponseDataToJSON,
} from './CreateOrderPickupResponseData.ts';

export interface CreateOrderPickupResponse {
  data: CreateOrderPickupResponseData;
}

export function CreateOrderPickupResponseFromJSON(json: any): CreateOrderPickupResponse {
  return CreateOrderPickupResponseFromJSONTyped(json, false);
}

export function CreateOrderPickupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPickupResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateOrderPickupResponseDataFromJSON(json['data']),
  };
}

export function CreateOrderPickupResponseToJSON(value?: CreateOrderPickupResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateOrderPickupResponseDataToJSON(value.data),
  };
}

