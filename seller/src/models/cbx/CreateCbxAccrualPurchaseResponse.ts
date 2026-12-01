import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxAccrualPurchaseResponseData,
  CreateCbxAccrualPurchaseResponseDataFromJSON,
  CreateCbxAccrualPurchaseResponseDataFromJSONTyped,
  CreateCbxAccrualPurchaseResponseDataToJSON,
} from './CreateCbxAccrualPurchaseResponseData.ts';

export interface CreateCbxAccrualPurchaseResponse {
  data: CreateCbxAccrualPurchaseResponseData;
}

export function CreateCbxAccrualPurchaseResponseFromJSON(json: any): CreateCbxAccrualPurchaseResponse {
  return CreateCbxAccrualPurchaseResponseFromJSONTyped(json, false);
}

export function CreateCbxAccrualPurchaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAccrualPurchaseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxAccrualPurchaseResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxAccrualPurchaseResponseToJSON(value?: CreateCbxAccrualPurchaseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxAccrualPurchaseResponseDataToJSON(value.data),
  };
}

