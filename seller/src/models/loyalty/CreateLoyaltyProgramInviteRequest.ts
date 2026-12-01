import { exists, mapValues } from '../../runtime.ts';
export interface CreateLoyaltyProgramInviteRequest {
  buyerUserIds: Array<string>;
}

export function CreateLoyaltyProgramInviteRequestFromJSON(json: any): CreateLoyaltyProgramInviteRequest {
  return CreateLoyaltyProgramInviteRequestFromJSONTyped(json, false);
}

export function CreateLoyaltyProgramInviteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyProgramInviteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'buyerUserIds': json['buyerUserIds'],
  };
}

export function CreateLoyaltyProgramInviteRequestToJSON(value?: CreateLoyaltyProgramInviteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'buyerUserIds': value.buyerUserIds,
  };
}

