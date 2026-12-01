import { exists, mapValues } from '../../runtime.ts';
export interface CreateLoyaltyProgramInviteResponseData {
  invited: number;
}

export function CreateLoyaltyProgramInviteResponseDataFromJSON(json: any): CreateLoyaltyProgramInviteResponseData {
  return CreateLoyaltyProgramInviteResponseDataFromJSONTyped(json, false);
}

export function CreateLoyaltyProgramInviteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyProgramInviteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'invited': json['invited'],
  };
}

export function CreateLoyaltyProgramInviteResponseDataToJSON(value?: CreateLoyaltyProgramInviteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'invited': value.invited,
  };
}

