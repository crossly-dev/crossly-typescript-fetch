import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateLoyaltyProgramResponseData,
  UpdateLoyaltyProgramResponseDataFromJSON,
  UpdateLoyaltyProgramResponseDataFromJSONTyped,
  UpdateLoyaltyProgramResponseDataToJSON,
} from './UpdateLoyaltyProgramResponseData.ts';

export interface UpdateLoyaltyProgramResponse {
  data: UpdateLoyaltyProgramResponseData;
}

export function UpdateLoyaltyProgramResponseFromJSON(json: any): UpdateLoyaltyProgramResponse {
  return UpdateLoyaltyProgramResponseFromJSONTyped(json, false);
}

export function UpdateLoyaltyProgramResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLoyaltyProgramResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateLoyaltyProgramResponseDataFromJSON(json['data']),
  };
}

export function UpdateLoyaltyProgramResponseToJSON(value?: UpdateLoyaltyProgramResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateLoyaltyProgramResponseDataToJSON(value.data),
  };
}

