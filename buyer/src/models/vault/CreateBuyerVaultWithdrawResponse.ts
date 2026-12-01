import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerVaultWithdrawResponseData,
  CreateBuyerVaultWithdrawResponseDataFromJSON,
  CreateBuyerVaultWithdrawResponseDataFromJSONTyped,
  CreateBuyerVaultWithdrawResponseDataToJSON,
} from './CreateBuyerVaultWithdrawResponseData.ts';

export interface CreateBuyerVaultWithdrawResponse {
  data: CreateBuyerVaultWithdrawResponseData;
}

export function CreateBuyerVaultWithdrawResponseFromJSON(json: any): CreateBuyerVaultWithdrawResponse {
  return CreateBuyerVaultWithdrawResponseFromJSONTyped(json, false);
}

export function CreateBuyerVaultWithdrawResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerVaultWithdrawResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerVaultWithdrawResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerVaultWithdrawResponseToJSON(value?: CreateBuyerVaultWithdrawResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerVaultWithdrawResponseDataToJSON(value.data),
  };
}

