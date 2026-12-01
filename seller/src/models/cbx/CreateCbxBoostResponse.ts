import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxBoostResponseData,
  CreateCbxBoostResponseDataFromJSON,
  CreateCbxBoostResponseDataFromJSONTyped,
  CreateCbxBoostResponseDataToJSON,
} from './CreateCbxBoostResponseData.ts';

export interface CreateCbxBoostResponse {
  data: CreateCbxBoostResponseData;
}

export function CreateCbxBoostResponseFromJSON(json: any): CreateCbxBoostResponse {
  return CreateCbxBoostResponseFromJSONTyped(json, false);
}

export function CreateCbxBoostResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxBoostResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxBoostResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxBoostResponseToJSON(value?: CreateCbxBoostResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxBoostResponseDataToJSON(value.data),
  };
}

