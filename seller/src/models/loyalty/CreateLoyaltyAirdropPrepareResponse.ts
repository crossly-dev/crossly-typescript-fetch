import { exists, mapValues } from '../../runtime.ts';
import {
  CreateLoyaltyAirdropPrepareResponseData,
  CreateLoyaltyAirdropPrepareResponseDataFromJSON,
  CreateLoyaltyAirdropPrepareResponseDataFromJSONTyped,
  CreateLoyaltyAirdropPrepareResponseDataToJSON,
} from './CreateLoyaltyAirdropPrepareResponseData.ts';

export interface CreateLoyaltyAirdropPrepareResponse {
  data: CreateLoyaltyAirdropPrepareResponseData;
}

export function CreateLoyaltyAirdropPrepareResponseFromJSON(json: any): CreateLoyaltyAirdropPrepareResponse {
  return CreateLoyaltyAirdropPrepareResponseFromJSONTyped(json, false);
}

export function CreateLoyaltyAirdropPrepareResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyAirdropPrepareResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateLoyaltyAirdropPrepareResponseDataFromJSON(json['data']),
  };
}

export function CreateLoyaltyAirdropPrepareResponseToJSON(value?: CreateLoyaltyAirdropPrepareResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateLoyaltyAirdropPrepareResponseDataToJSON(value.data),
  };
}

