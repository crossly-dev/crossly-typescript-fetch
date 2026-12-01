import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCosmCosmeticBuyResponseData,
  CreateCosmCosmeticBuyResponseDataFromJSON,
  CreateCosmCosmeticBuyResponseDataFromJSONTyped,
  CreateCosmCosmeticBuyResponseDataToJSON,
} from './CreateCosmCosmeticBuyResponseData.ts';

export interface CreateCosmCosmeticBuyResponse {
  data: CreateCosmCosmeticBuyResponseData;
}

export function CreateCosmCosmeticBuyResponseFromJSON(json: any): CreateCosmCosmeticBuyResponse {
  return CreateCosmCosmeticBuyResponseFromJSONTyped(json, false);
}

export function CreateCosmCosmeticBuyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmCosmeticBuyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCosmCosmeticBuyResponseDataFromJSON(json['data']),
  };
}

export function CreateCosmCosmeticBuyResponseToJSON(value?: CreateCosmCosmeticBuyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCosmCosmeticBuyResponseDataToJSON(value.data),
  };
}

