import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxCreditDrawResponseData,
  CreateCbxCreditDrawResponseDataFromJSON,
  CreateCbxCreditDrawResponseDataFromJSONTyped,
  CreateCbxCreditDrawResponseDataToJSON,
} from './CreateCbxCreditDrawResponseData.ts';

export interface CreateCbxCreditDrawResponse {
  data: CreateCbxCreditDrawResponseData;
}

export function CreateCbxCreditDrawResponseFromJSON(json: any): CreateCbxCreditDrawResponse {
  return CreateCbxCreditDrawResponseFromJSONTyped(json, false);
}

export function CreateCbxCreditDrawResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCreditDrawResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxCreditDrawResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxCreditDrawResponseToJSON(value?: CreateCbxCreditDrawResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxCreditDrawResponseDataToJSON(value.data),
  };
}

