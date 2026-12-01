import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOrderPickupLabelResponseData,
  CreateOrderPickupLabelResponseDataFromJSON,
  CreateOrderPickupLabelResponseDataFromJSONTyped,
  CreateOrderPickupLabelResponseDataToJSON,
} from './CreateOrderPickupLabelResponseData.ts';

export interface CreateOrderPickupLabelResponse {
  data: CreateOrderPickupLabelResponseData;
}

export function CreateOrderPickupLabelResponseFromJSON(json: any): CreateOrderPickupLabelResponse {
  return CreateOrderPickupLabelResponseFromJSONTyped(json, false);
}

export function CreateOrderPickupLabelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPickupLabelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateOrderPickupLabelResponseDataFromJSON(json['data']),
  };
}

export function CreateOrderPickupLabelResponseToJSON(value?: CreateOrderPickupLabelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateOrderPickupLabelResponseDataToJSON(value.data),
  };
}

