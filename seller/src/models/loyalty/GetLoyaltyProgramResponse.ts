import { exists, mapValues } from '../../runtime.ts';
import {
  GetLoyaltyProgramResponseData,
  GetLoyaltyProgramResponseDataFromJSON,
  GetLoyaltyProgramResponseDataFromJSONTyped,
  GetLoyaltyProgramResponseDataToJSON,
} from './GetLoyaltyProgramResponseData.ts';

export interface GetLoyaltyProgramResponse {
  data?: GetLoyaltyProgramResponseData | null;
}

export function GetLoyaltyProgramResponseFromJSON(json: any): GetLoyaltyProgramResponse {
  return GetLoyaltyProgramResponseFromJSONTyped(json, false);
}

export function GetLoyaltyProgramResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetLoyaltyProgramResponseDataFromJSON(json['data']),
  };
}

export function GetLoyaltyProgramResponseToJSON(value?: GetLoyaltyProgramResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetLoyaltyProgramResponseDataToJSON(value.data),
  };
}

