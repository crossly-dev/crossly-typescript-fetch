import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxCreditFreezeResponseData,
  CreateCbxCreditFreezeResponseDataFromJSON,
  CreateCbxCreditFreezeResponseDataFromJSONTyped,
  CreateCbxCreditFreezeResponseDataToJSON,
} from './CreateCbxCreditFreezeResponseData.ts';

export interface CreateCbxCreditFreezeResponse {
  data: CreateCbxCreditFreezeResponseData;
}

export function CreateCbxCreditFreezeResponseFromJSON(json: any): CreateCbxCreditFreezeResponse {
  return CreateCbxCreditFreezeResponseFromJSONTyped(json, false);
}

export function CreateCbxCreditFreezeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCreditFreezeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxCreditFreezeResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxCreditFreezeResponseToJSON(value?: CreateCbxCreditFreezeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxCreditFreezeResponseDataToJSON(value.data),
  };
}

