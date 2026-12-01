import { exists, mapValues } from '../../runtime.ts';
import {
  GetLoyaltyProgramMemberResponseData,
  GetLoyaltyProgramMemberResponseDataFromJSON,
  GetLoyaltyProgramMemberResponseDataFromJSONTyped,
  GetLoyaltyProgramMemberResponseDataToJSON,
} from './GetLoyaltyProgramMemberResponseData.ts';

export interface GetLoyaltyProgramMemberResponse {
  data: GetLoyaltyProgramMemberResponseData;
}

export function GetLoyaltyProgramMemberResponseFromJSON(json: any): GetLoyaltyProgramMemberResponse {
  return GetLoyaltyProgramMemberResponseFromJSONTyped(json, false);
}

export function GetLoyaltyProgramMemberResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramMemberResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetLoyaltyProgramMemberResponseDataFromJSON(json['data']),
  };
}

export function GetLoyaltyProgramMemberResponseToJSON(value?: GetLoyaltyProgramMemberResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetLoyaltyProgramMemberResponseDataToJSON(value.data),
  };
}

