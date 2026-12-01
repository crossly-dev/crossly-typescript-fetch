import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxClaimResponseData,
  CreateCbxClaimResponseDataFromJSON,
  CreateCbxClaimResponseDataFromJSONTyped,
  CreateCbxClaimResponseDataToJSON,
} from './CreateCbxClaimResponseData.ts';

export interface CreateCbxClaimResponse {
  data: CreateCbxClaimResponseData;
}

export function CreateCbxClaimResponseFromJSON(json: any): CreateCbxClaimResponse {
  return CreateCbxClaimResponseFromJSONTyped(json, false);
}

export function CreateCbxClaimResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxClaimResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxClaimResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxClaimResponseToJSON(value?: CreateCbxClaimResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxClaimResponseDataToJSON(value.data),
  };
}

