import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCosmCosmeticClaimResponseData,
  CreateCosmCosmeticClaimResponseDataFromJSON,
  CreateCosmCosmeticClaimResponseDataFromJSONTyped,
  CreateCosmCosmeticClaimResponseDataToJSON,
} from './CreateCosmCosmeticClaimResponseData.ts';

export interface CreateCosmCosmeticClaimResponse {
  data: CreateCosmCosmeticClaimResponseData;
}

export function CreateCosmCosmeticClaimResponseFromJSON(json: any): CreateCosmCosmeticClaimResponse {
  return CreateCosmCosmeticClaimResponseFromJSONTyped(json, false);
}

export function CreateCosmCosmeticClaimResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmCosmeticClaimResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCosmCosmeticClaimResponseDataFromJSON(json['data']),
  };
}

export function CreateCosmCosmeticClaimResponseToJSON(value?: CreateCosmCosmeticClaimResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCosmCosmeticClaimResponseDataToJSON(value.data),
  };
}

