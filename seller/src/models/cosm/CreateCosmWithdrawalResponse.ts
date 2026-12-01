import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCosmWithdrawalResponseData,
  CreateCosmWithdrawalResponseDataFromJSON,
  CreateCosmWithdrawalResponseDataFromJSONTyped,
  CreateCosmWithdrawalResponseDataToJSON,
} from './CreateCosmWithdrawalResponseData.ts';

export interface CreateCosmWithdrawalResponse {
  data: CreateCosmWithdrawalResponseData;
}

export function CreateCosmWithdrawalResponseFromJSON(json: any): CreateCosmWithdrawalResponse {
  return CreateCosmWithdrawalResponseFromJSONTyped(json, false);
}

export function CreateCosmWithdrawalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmWithdrawalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCosmWithdrawalResponseDataFromJSON(json['data']),
  };
}

export function CreateCosmWithdrawalResponseToJSON(value?: CreateCosmWithdrawalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCosmWithdrawalResponseDataToJSON(value.data),
  };
}

