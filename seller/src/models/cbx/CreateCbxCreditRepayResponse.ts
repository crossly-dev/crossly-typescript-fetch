import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxCreditRepayResponseData,
  CreateCbxCreditRepayResponseDataFromJSON,
  CreateCbxCreditRepayResponseDataFromJSONTyped,
  CreateCbxCreditRepayResponseDataToJSON,
} from './CreateCbxCreditRepayResponseData.ts';

export interface CreateCbxCreditRepayResponse {
  data: CreateCbxCreditRepayResponseData;
}

export function CreateCbxCreditRepayResponseFromJSON(json: any): CreateCbxCreditRepayResponse {
  return CreateCbxCreditRepayResponseFromJSONTyped(json, false);
}

export function CreateCbxCreditRepayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCreditRepayResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxCreditRepayResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxCreditRepayResponseToJSON(value?: CreateCbxCreditRepayResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxCreditRepayResponseDataToJSON(value.data),
  };
}

