import { exists, mapValues } from '../../runtime.ts';
export interface GetLoyaltyProgramMemberResponseDataOverride {
  tierId: string;
  reason?: string | null;
}

export function GetLoyaltyProgramMemberResponseDataOverrideFromJSON(json: any): GetLoyaltyProgramMemberResponseDataOverride {
  return GetLoyaltyProgramMemberResponseDataOverrideFromJSONTyped(json, false);
}

export function GetLoyaltyProgramMemberResponseDataOverrideFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramMemberResponseDataOverride {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tierId': json['tierId'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function GetLoyaltyProgramMemberResponseDataOverrideToJSON(value?: GetLoyaltyProgramMemberResponseDataOverride | null): any {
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

