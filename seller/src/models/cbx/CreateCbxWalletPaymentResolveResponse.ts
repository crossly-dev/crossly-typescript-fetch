import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxWalletPaymentResolveResponseData,
  CreateCbxWalletPaymentResolveResponseDataFromJSON,
  CreateCbxWalletPaymentResolveResponseDataFromJSONTyped,
  CreateCbxWalletPaymentResolveResponseDataToJSON,
} from './CreateCbxWalletPaymentResolveResponseData.ts';

export interface CreateCbxWalletPaymentResolveResponse {
  data: CreateCbxWalletPaymentResolveResponseData;
}

export function CreateCbxWalletPaymentResolveResponseFromJSON(json: any): CreateCbxWalletPaymentResolveResponse {
  return CreateCbxWalletPaymentResolveResponseFromJSONTyped(json, false);
}

export function CreateCbxWalletPaymentResolveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletPaymentResolveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxWalletPaymentResolveResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxWalletPaymentResolveResponseToJSON(value?: CreateCbxWalletPaymentResolveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxWalletPaymentResolveResponseDataToJSON(value.data),
  };
}

