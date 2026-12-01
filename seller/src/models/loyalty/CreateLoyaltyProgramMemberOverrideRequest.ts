import { exists, mapValues } from '../../runtime.ts';
export interface CreateLoyaltyProgramMemberOverrideRequest {
  tierId: string | null;
  reason?: string | null;
}

export function CreateLoyaltyProgramMemberOverrideRequestFromJSON(json: any): CreateLoyaltyProgramMemberOverrideRequest {
  return CreateLoyaltyProgramMemberOverrideRequestFromJSONTyped(json, false);
}

export function CreateLoyaltyProgramMemberOverrideRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyProgramMemberOverrideRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tierId': json['tierId'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateLoyaltyProgramMemberOverrideRequestToJSON(value?: CreateLoyaltyProgramMemberOverrideRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tierId': value.tierId,
    'reason': value.reason,
  };
}

