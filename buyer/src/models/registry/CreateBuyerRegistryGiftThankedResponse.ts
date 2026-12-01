import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerRegistryGiftThankedResponseData,
  CreateBuyerRegistryGiftThankedResponseDataFromJSON,
  CreateBuyerRegistryGiftThankedResponseDataFromJSONTyped,
  CreateBuyerRegistryGiftThankedResponseDataToJSON,
} from './CreateBuyerRegistryGiftThankedResponseData.ts';

export interface CreateBuyerRegistryGiftThankedResponse {
  data: CreateBuyerRegistryGiftThankedResponseData;
}

export function CreateBuyerRegistryGiftThankedResponseFromJSON(json: any): CreateBuyerRegistryGiftThankedResponse {
  return CreateBuyerRegistryGiftThankedResponseFromJSONTyped(json, false);
}

export function CreateBuyerRegistryGiftThankedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRegistryGiftThankedResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerRegistryGiftThankedResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerRegistryGiftThankedResponseToJSON(value?: CreateBuyerRegistryGiftThankedResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerRegistryGiftThankedResponseDataToJSON(value.data),
  };
}

