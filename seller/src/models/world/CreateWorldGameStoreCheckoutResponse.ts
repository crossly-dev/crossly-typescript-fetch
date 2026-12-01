import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldGameStoreCheckoutResponseData,
  CreateWorldGameStoreCheckoutResponseDataFromJSON,
  CreateWorldGameStoreCheckoutResponseDataFromJSONTyped,
  CreateWorldGameStoreCheckoutResponseDataToJSON,
} from './CreateWorldGameStoreCheckoutResponseData.ts';

export interface CreateWorldGameStoreCheckoutResponse {
  data: CreateWorldGameStoreCheckoutResponseData;
}

export function CreateWorldGameStoreCheckoutResponseFromJSON(json: any): CreateWorldGameStoreCheckoutResponse {
  return CreateWorldGameStoreCheckoutResponseFromJSONTyped(json, false);
}

export function CreateWorldGameStoreCheckoutResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGameStoreCheckoutResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldGameStoreCheckoutResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldGameStoreCheckoutResponseToJSON(value?: CreateWorldGameStoreCheckoutResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldGameStoreCheckoutResponseDataToJSON(value.data),
  };
}

