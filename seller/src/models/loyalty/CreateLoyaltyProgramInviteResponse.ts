import { exists, mapValues } from '../../runtime.ts';
import {
  CreateLoyaltyProgramInviteResponseData,
  CreateLoyaltyProgramInviteResponseDataFromJSON,
  CreateLoyaltyProgramInviteResponseDataFromJSONTyped,
  CreateLoyaltyProgramInviteResponseDataToJSON,
} from './CreateLoyaltyProgramInviteResponseData.ts';

export interface CreateLoyaltyProgramInviteResponse {
  data: CreateLoyaltyProgramInviteResponseData;
}

export function CreateLoyaltyProgramInviteResponseFromJSON(json: any): CreateLoyaltyProgramInviteResponse {
  return CreateLoyaltyProgramInviteResponseFromJSONTyped(json, false);
}

export function CreateLoyaltyProgramInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyProgramInviteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateLoyaltyProgramInviteResponseDataFromJSON(json['data']),
  };
}

export function CreateLoyaltyProgramInviteResponseToJSON(value?: CreateLoyaltyProgramInviteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateLoyaltyProgramInviteResponseDataToJSON(value.data),
  };
}

