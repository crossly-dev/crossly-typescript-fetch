import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCosmCosmeticBuyCbxResponseData,
  CreateCosmCosmeticBuyCbxResponseDataFromJSON,
  CreateCosmCosmeticBuyCbxResponseDataFromJSONTyped,
  CreateCosmCosmeticBuyCbxResponseDataToJSON,
} from './CreateCosmCosmeticBuyCbxResponseData.ts';

export interface CreateCosmCosmeticBuyCbxResponse {
  data: CreateCosmCosmeticBuyCbxResponseData;
}

export function CreateCosmCosmeticBuyCbxResponseFromJSON(json: any): CreateCosmCosmeticBuyCbxResponse {
  return CreateCosmCosmeticBuyCbxResponseFromJSONTyped(json, false);
}

export function CreateCosmCosmeticBuyCbxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmCosmeticBuyCbxResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCosmCosmeticBuyCbxResponseDataFromJSON(json['data']),
  };
}

export function CreateCosmCosmeticBuyCbxResponseToJSON(value?: CreateCosmCosmeticBuyCbxResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCosmCosmeticBuyCbxResponseDataToJSON(value.data),
  };
}

