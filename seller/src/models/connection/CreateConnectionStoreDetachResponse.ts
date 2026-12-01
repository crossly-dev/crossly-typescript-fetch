import { exists, mapValues } from '../../runtime.ts';
import {
  CreateConnectionStoreDetachResponseData,
  CreateConnectionStoreDetachResponseDataFromJSON,
  CreateConnectionStoreDetachResponseDataFromJSONTyped,
  CreateConnectionStoreDetachResponseDataToJSON,
} from './CreateConnectionStoreDetachResponseData.ts';

export interface CreateConnectionStoreDetachResponse {
  data: CreateConnectionStoreDetachResponseData;
}

export function CreateConnectionStoreDetachResponseFromJSON(json: any): CreateConnectionStoreDetachResponse {
  return CreateConnectionStoreDetachResponseFromJSONTyped(json, false);
}

export function CreateConnectionStoreDetachResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionStoreDetachResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateConnectionStoreDetachResponseDataFromJSON(json['data']),
  };
}

export function CreateConnectionStoreDetachResponseToJSON(value?: CreateConnectionStoreDetachResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateConnectionStoreDetachResponseDataToJSON(value.data),
  };
}

