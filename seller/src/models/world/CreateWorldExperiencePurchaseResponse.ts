import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePurchaseResponseData,
  CreateWorldExperiencePurchaseResponseDataFromJSON,
  CreateWorldExperiencePurchaseResponseDataFromJSONTyped,
  CreateWorldExperiencePurchaseResponseDataToJSON,
} from './CreateWorldExperiencePurchaseResponseData.ts';

export interface CreateWorldExperiencePurchaseResponse {
  data: CreateWorldExperiencePurchaseResponseData;
}

export function CreateWorldExperiencePurchaseResponseFromJSON(json: any): CreateWorldExperiencePurchaseResponse {
  return CreateWorldExperiencePurchaseResponseFromJSONTyped(json, false);
}

export function CreateWorldExperiencePurchaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePurchaseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperiencePurchaseResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperiencePurchaseResponseToJSON(value?: CreateWorldExperiencePurchaseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperiencePurchaseResponseDataToJSON(value.data),
  };
}

