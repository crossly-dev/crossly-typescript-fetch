import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFundingPayVaultFeeResponseData,
  CreateFundingPayVaultFeeResponseDataFromJSON,
  CreateFundingPayVaultFeeResponseDataFromJSONTyped,
  CreateFundingPayVaultFeeResponseDataToJSON,
} from './CreateFundingPayVaultFeeResponseData.ts';

export interface CreateFundingPayVaultFeeResponse {
  data: CreateFundingPayVaultFeeResponseData;
}

export function CreateFundingPayVaultFeeResponseFromJSON(json: any): CreateFundingPayVaultFeeResponse {
  return CreateFundingPayVaultFeeResponseFromJSONTyped(json, false);
}

export function CreateFundingPayVaultFeeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPayVaultFeeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateFundingPayVaultFeeResponseDataFromJSON(json['data']),
  };
}

export function CreateFundingPayVaultFeeResponseToJSON(value?: CreateFundingPayVaultFeeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateFundingPayVaultFeeResponseDataToJSON(value.data),
  };
}

