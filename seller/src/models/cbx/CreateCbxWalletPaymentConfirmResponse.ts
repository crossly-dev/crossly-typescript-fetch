import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxWalletPaymentConfirmResponseData,
  CreateCbxWalletPaymentConfirmResponseDataFromJSON,
  CreateCbxWalletPaymentConfirmResponseDataFromJSONTyped,
  CreateCbxWalletPaymentConfirmResponseDataToJSON,
} from './CreateCbxWalletPaymentConfirmResponseData.ts';

export interface CreateCbxWalletPaymentConfirmResponse {
  data: CreateCbxWalletPaymentConfirmResponseData;
}

export function CreateCbxWalletPaymentConfirmResponseFromJSON(json: any): CreateCbxWalletPaymentConfirmResponse {
  return CreateCbxWalletPaymentConfirmResponseFromJSONTyped(json, false);
}

export function CreateCbxWalletPaymentConfirmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletPaymentConfirmResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxWalletPaymentConfirmResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxWalletPaymentConfirmResponseToJSON(value?: CreateCbxWalletPaymentConfirmResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxWalletPaymentConfirmResponseDataToJSON(value.data),
  };
}

