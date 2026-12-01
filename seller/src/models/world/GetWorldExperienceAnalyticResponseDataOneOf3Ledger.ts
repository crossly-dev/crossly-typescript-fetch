import { exists, mapValues } from '../../runtime.ts';
/**
 * The payout estimate: exactly the creator ledger the payout runs from.
 */
export interface GetWorldExperienceAnalyticResponseDataOneOf3Ledger {
  pendingCents: number;
  availableCents: number;
  paidCents: number;
  commerceAffiliateCents: number;
}

export function GetWorldExperienceAnalyticResponseDataOneOf3LedgerFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf3Ledger {
  return GetWorldExperienceAnalyticResponseDataOneOf3LedgerFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf3LedgerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf3Ledger {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pendingCents': json['pendingCents'],
    'availableCents': json['availableCents'],
    'paidCents': json['paidCents'],
    'commerceAffiliateCents': json['commerceAffiliateCents'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf3LedgerToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf3Ledger | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pendingCents': value.pendingCents,
    'availableCents': value.availableCents,
    'paidCents': value.paidCents,
    'commerceAffiliateCents': value.commerceAffiliateCents,
  };
}

