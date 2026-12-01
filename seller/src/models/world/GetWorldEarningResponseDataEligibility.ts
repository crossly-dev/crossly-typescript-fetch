import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldEarningResponseDataEligibility {
  eligible: boolean;
  adult: boolean;
  identityVerified: boolean;
  payoutAccountReady: boolean;
  countrySupported: boolean;
  /**
   * Where the next payout goes: the creator account, the person's own Connect account, or nowhere yet.
   */
  destinationKind?: GetWorldEarningResponseDataEligibilityDestinationKindEnum;
  /**
   * What is still needed, in words, in the order to do it.
   */
  missing: Array<string>;
}

export enum GetWorldEarningResponseDataEligibilityDestinationKindEnum {
  Creator = 'creator',
  OwnConnectFallback = 'own_connect_fallback'
}

export function GetWorldEarningResponseDataEligibilityFromJSON(json: any): GetWorldEarningResponseDataEligibility {
  return GetWorldEarningResponseDataEligibilityFromJSONTyped(json, false);
}

export function GetWorldEarningResponseDataEligibilityFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEarningResponseDataEligibility {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'eligible': json['eligible'],
    'adult': json['adult'],
    'identityVerified': json['identityVerified'],
    'payoutAccountReady': json['payoutAccountReady'],
    'countrySupported': json['countrySupported'],
    'destinationKind': !exists(json, 'destinationKind') ? undefined : json['destinationKind'],
    'missing': json['missing'],
  };
}

export function GetWorldEarningResponseDataEligibilityToJSON(value?: GetWorldEarningResponseDataEligibility | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'eligible': value.eligible,
    'adult': value.adult,
    'identityVerified': value.identityVerified,
    'payoutAccountReady': value.payoutAccountReady,
    'countrySupported': value.countrySupported,
    'destinationKind': value.destinationKind,
    'missing': value.missing,
  };
}

