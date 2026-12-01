import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldEarningResponseDataBalances,
  GetWorldEarningResponseDataBalancesFromJSON,
  GetWorldEarningResponseDataBalancesFromJSONTyped,
  GetWorldEarningResponseDataBalancesToJSON,
} from './GetWorldEarningResponseDataBalances.ts';
import {
  GetWorldEarningResponseDataEligibility,
  GetWorldEarningResponseDataEligibilityFromJSON,
  GetWorldEarningResponseDataEligibilityFromJSONTyped,
  GetWorldEarningResponseDataEligibilityToJSON,
} from './GetWorldEarningResponseDataEligibility.ts';

export interface GetWorldEarningResponseData {
  currency: string;
  balances: GetWorldEarningResponseDataBalances;
  payoutMinimumCents: number;
  nextPayoutDate: string;
  nextPayoutCents: number;
  carriesForward: boolean;
  eligibility: GetWorldEarningResponseDataEligibility;
  termsVersion: number;
  creatorSharePct: number;
  maturityDays: number;
}

export function GetWorldEarningResponseDataFromJSON(json: any): GetWorldEarningResponseData {
  return GetWorldEarningResponseDataFromJSONTyped(json, false);
}

export function GetWorldEarningResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEarningResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'currency': json['currency'],
    'balances': GetWorldEarningResponseDataBalancesFromJSON(json['balances']),
    'payoutMinimumCents': json['payoutMinimumCents'],
    'nextPayoutDate': json['nextPayoutDate'],
    'nextPayoutCents': json['nextPayoutCents'],
    'carriesForward': json['carriesForward'],
    'eligibility': GetWorldEarningResponseDataEligibilityFromJSON(json['eligibility']),
    'termsVersion': json['termsVersion'],
    'creatorSharePct': json['creatorSharePct'],
    'maturityDays': json['maturityDays'],
  };
}

export function GetWorldEarningResponseDataToJSON(value?: GetWorldEarningResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'currency': value.currency,
    'balances': GetWorldEarningResponseDataBalancesToJSON(value.balances),
    'payoutMinimumCents': value.payoutMinimumCents,
    'nextPayoutDate': value.nextPayoutDate,
    'nextPayoutCents': value.nextPayoutCents,
    'carriesForward': value.carriesForward,
    'eligibility': GetWorldEarningResponseDataEligibilityToJSON(value.eligibility),
    'termsVersion': value.termsVersion,
    'creatorSharePct': value.creatorSharePct,
    'maturityDays': value.maturityDays,
  };
}

