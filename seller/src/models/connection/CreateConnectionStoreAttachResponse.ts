import { exists, mapValues } from '../../runtime.ts';
import {
  CreateConnectionStoreAttachResponseData,
  CreateConnectionStoreAttachResponseDataFromJSON,
  CreateConnectionStoreAttachResponseDataFromJSONTyped,
  CreateConnectionStoreAttachResponseDataToJSON,
} from './CreateConnectionStoreAttachResponseData.ts';

export interface CreateConnectionStoreAttachResponse {
  data: CreateConnectionStoreAttachResponseData;
}

export function CreateConnectionStoreAttachResponseFromJSON(json: any): CreateConnectionStoreAttachResponse {
  return CreateConnectionStoreAttachResponseFromJSONTyped(json, false);
}

export function CreateConnectionStoreAttachResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionStoreAttachResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateConnectionStoreAttachResponseDataFromJSON(json['data']),
  };
}

export function CreateConnectionStoreAttachResponseToJSON(value?: CreateConnectionStoreAttachResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateConnectionStoreAttachResponseDataToJSON(value.data),
  };
}

