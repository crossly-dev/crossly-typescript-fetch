import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerVaultListResponseData,
  CreateBuyerVaultListResponseDataFromJSON,
  CreateBuyerVaultListResponseDataFromJSONTyped,
  CreateBuyerVaultListResponseDataToJSON,
} from './CreateBuyerVaultListResponseData.ts';

export interface CreateBuyerVaultListResponse {
  data: CreateBuyerVaultListResponseData;
}

export function CreateBuyerVaultListResponseFromJSON(json: any): CreateBuyerVaultListResponse {
  return CreateBuyerVaultListResponseFromJSONTyped(json, false);
}

export function CreateBuyerVaultListResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerVaultListResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerVaultListResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerVaultListResponseToJSON(value?: CreateBuyerVaultListResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerVaultListResponseDataToJSON(value.data),
  };
}

