import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerOrderEligibilityResponseDataInr {
  eligible: boolean;
  /**
   * Why not: not_paid, refunded, case_exists, delivered, received, too_early, window_closed.
   */
  reason?: string | null;
  opensAt?: string | null;
  closesAt?: string | null;
}

export function GetBuyerOrderEligibilityResponseDataInrFromJSON(json: any): GetBuyerOrderEligibilityResponseDataInr {
  return GetBuyerOrderEligibilityResponseDataInrFromJSONTyped(json, false);
}

export function GetBuyerOrderEligibilityResponseDataInrFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerOrderEligibilityResponseDataInr {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'eligible': json['eligible'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'opensAt': !exists(json, 'opensAt') ? undefined : json['opensAt'],
    'closesAt': !exists(json, 'closesAt') ? undefined : json['closesAt'],
  };
}

export function GetBuyerOrderEligibilityResponseDataInrToJSON(value?: GetBuyerOrderEligibilityResponseDataInr | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'eligible': value.eligible,
    'reason': value.reason,
    'opensAt': value.opensAt,
    'closesAt': value.closesAt,
  };
}

