import { exists, mapValues } from '../../runtime.ts';
import {
  CreateInventoryAdjustResponseData,
  CreateInventoryAdjustResponseDataFromJSON,
  CreateInventoryAdjustResponseDataFromJSONTyped,
  CreateInventoryAdjustResponseDataToJSON,
} from './CreateInventoryAdjustResponseData.ts';

export interface CreateInventoryAdjustResponse {
  data: CreateInventoryAdjustResponseData;
}

export function CreateInventoryAdjustResponseFromJSON(json: any): CreateInventoryAdjustResponse {
  return CreateInventoryAdjustResponseFromJSONTyped(json, false);
}

export function CreateInventoryAdjustResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryAdjustResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateInventoryAdjustResponseDataFromJSON(json['data']),
  };
}

export function CreateInventoryAdjustResponseToJSON(value?: CreateInventoryAdjustResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateInventoryAdjustResponseDataToJSON(value.data),
  };
}

