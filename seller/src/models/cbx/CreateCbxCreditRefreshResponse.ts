import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxCreditRefreshResponseData,
  CreateCbxCreditRefreshResponseDataFromJSON,
  CreateCbxCreditRefreshResponseDataFromJSONTyped,
  CreateCbxCreditRefreshResponseDataToJSON,
} from './CreateCbxCreditRefreshResponseData.ts';

export interface CreateCbxCreditRefreshResponse {
  data: CreateCbxCreditRefreshResponseData;
}

export function CreateCbxCreditRefreshResponseFromJSON(json: any): CreateCbxCreditRefreshResponse {
  return CreateCbxCreditRefreshResponseFromJSONTyped(json, false);
}

export function CreateCbxCreditRefreshResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCreditRefreshResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxCreditRefreshResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxCreditRefreshResponseToJSON(value?: CreateCbxCreditRefreshResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxCreditRefreshResponseDataToJSON(value.data),
  };
}

