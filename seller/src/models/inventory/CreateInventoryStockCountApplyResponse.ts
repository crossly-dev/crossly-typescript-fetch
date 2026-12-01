import { exists, mapValues } from '../../runtime.ts';
import {
  CreateInventoryStockCountApplyResponseData,
  CreateInventoryStockCountApplyResponseDataFromJSON,
  CreateInventoryStockCountApplyResponseDataFromJSONTyped,
  CreateInventoryStockCountApplyResponseDataToJSON,
} from './CreateInventoryStockCountApplyResponseData.ts';

export interface CreateInventoryStockCountApplyResponse {
  data: CreateInventoryStockCountApplyResponseData;
}

export function CreateInventoryStockCountApplyResponseFromJSON(json: any): CreateInventoryStockCountApplyResponse {
  return CreateInventoryStockCountApplyResponseFromJSONTyped(json, false);
}

export function CreateInventoryStockCountApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryStockCountApplyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateInventoryStockCountApplyResponseDataFromJSON(json['data']),
  };
}

export function CreateInventoryStockCountApplyResponseToJSON(value?: CreateInventoryStockCountApplyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateInventoryStockCountApplyResponseDataToJSON(value.data),
  };
}

