import { exists, mapValues } from '../../runtime.ts';
export interface GetLoyaltyProgramResponseDataPaidMembership {
  enabled: boolean;
  monthlyCents?: number | null;
}

export function GetLoyaltyProgramResponseDataPaidMembershipFromJSON(json: any): GetLoyaltyProgramResponseDataPaidMembership {
  return GetLoyaltyProgramResponseDataPaidMembershipFromJSONTyped(json, false);
}

export function GetLoyaltyProgramResponseDataPaidMembershipFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramResponseDataPaidMembership {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'monthlyCents': !exists(json, 'monthlyCents') ? undefined : json['monthlyCents'],
  };
}

export function GetLoyaltyProgramResponseDataPaidMembershipToJSON(value?: GetLoyaltyProgramResponseDataPaidMembership | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'monthlyCents': value.monthlyCents,
  };
}

