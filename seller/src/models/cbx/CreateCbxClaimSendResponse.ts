import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxClaimSendResponseData,
  CreateCbxClaimSendResponseDataFromJSON,
  CreateCbxClaimSendResponseDataFromJSONTyped,
  CreateCbxClaimSendResponseDataToJSON,
} from './CreateCbxClaimSendResponseData.ts';

export interface CreateCbxClaimSendResponse {
  data: CreateCbxClaimSendResponseData;
}

export function CreateCbxClaimSendResponseFromJSON(json: any): CreateCbxClaimSendResponse {
  return CreateCbxClaimSendResponseFromJSONTyped(json, false);
}

export function CreateCbxClaimSendResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxClaimSendResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxClaimSendResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxClaimSendResponseToJSON(value?: CreateCbxClaimSendResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxClaimSendResponseDataToJSON(value.data),
  };
}

