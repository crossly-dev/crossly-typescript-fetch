import { exists, mapValues } from '../../runtime.ts';
import {
  CreateEmbedKeyResponseData,
  CreateEmbedKeyResponseDataFromJSON,
  CreateEmbedKeyResponseDataFromJSONTyped,
  CreateEmbedKeyResponseDataToJSON,
} from './CreateEmbedKeyResponseData.ts';

export interface CreateEmbedKeyResponse {
  data: CreateEmbedKeyResponseData;
}

export function CreateEmbedKeyResponseFromJSON(json: any): CreateEmbedKeyResponse {
  return CreateEmbedKeyResponseFromJSONTyped(json, false);
}

export function CreateEmbedKeyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmbedKeyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateEmbedKeyResponseDataFromJSON(json['data']),
  };
}

export function CreateEmbedKeyResponseToJSON(value?: CreateEmbedKeyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateEmbedKeyResponseDataToJSON(value.data),
  };
}

