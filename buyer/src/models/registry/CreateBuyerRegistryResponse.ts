import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerRegistryResponseData,
  CreateBuyerRegistryResponseDataFromJSON,
  CreateBuyerRegistryResponseDataFromJSONTyped,
  CreateBuyerRegistryResponseDataToJSON,
} from './CreateBuyerRegistryResponseData.ts';

export interface CreateBuyerRegistryResponse {
  data: CreateBuyerRegistryResponseData;
}

export function CreateBuyerRegistryResponseFromJSON(json: any): CreateBuyerRegistryResponse {
  return CreateBuyerRegistryResponseFromJSONTyped(json, false);
}

export function CreateBuyerRegistryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRegistryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerRegistryResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerRegistryResponseToJSON(value?: CreateBuyerRegistryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerRegistryResponseDataToJSON(value.data),
  };
}

