import { exists, mapValues } from '../../runtime.ts';
import {
  CreateLoyaltyTierResponseData,
  CreateLoyaltyTierResponseDataFromJSON,
  CreateLoyaltyTierResponseDataFromJSONTyped,
  CreateLoyaltyTierResponseDataToJSON,
} from './CreateLoyaltyTierResponseData.ts';

export interface CreateLoyaltyTierResponse {
  data: CreateLoyaltyTierResponseData;
}

export function CreateLoyaltyTierResponseFromJSON(json: any): CreateLoyaltyTierResponse {
  return CreateLoyaltyTierResponseFromJSONTyped(json, false);
}

export function CreateLoyaltyTierResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyTierResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateLoyaltyTierResponseDataFromJSON(json['data']),
  };
}

export function CreateLoyaltyTierResponseToJSON(value?: CreateLoyaltyTierResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateLoyaltyTierResponseDataToJSON(value.data),
  };
}

