import { exists, mapValues } from '../../runtime.ts';
import {
  CreateLoyaltyProgramMemberPointResponseData,
  CreateLoyaltyProgramMemberPointResponseDataFromJSON,
  CreateLoyaltyProgramMemberPointResponseDataFromJSONTyped,
  CreateLoyaltyProgramMemberPointResponseDataToJSON,
} from './CreateLoyaltyProgramMemberPointResponseData.ts';

export interface CreateLoyaltyProgramMemberPointResponse {
  data: CreateLoyaltyProgramMemberPointResponseData;
}

export function CreateLoyaltyProgramMemberPointResponseFromJSON(json: any): CreateLoyaltyProgramMemberPointResponse {
  return CreateLoyaltyProgramMemberPointResponseFromJSONTyped(json, false);
}

export function CreateLoyaltyProgramMemberPointResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyProgramMemberPointResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateLoyaltyProgramMemberPointResponseDataFromJSON(json['data']),
  };
}

export function CreateLoyaltyProgramMemberPointResponseToJSON(value?: CreateLoyaltyProgramMemberPointResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateLoyaltyProgramMemberPointResponseDataToJSON(value.data),
  };
}

