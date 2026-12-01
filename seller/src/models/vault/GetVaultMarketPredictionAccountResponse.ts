import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketPredictionAccountResponseAccount,
  GetVaultMarketPredictionAccountResponseAccountFromJSON,
  GetVaultMarketPredictionAccountResponseAccountFromJSONTyped,
  GetVaultMarketPredictionAccountResponseAccountToJSON,
} from './GetVaultMarketPredictionAccountResponseAccount.ts';
import {
  GetVaultMarketPredictionAccountResponseEligibility,
  GetVaultMarketPredictionAccountResponseEligibilityFromJSON,
  GetVaultMarketPredictionAccountResponseEligibilityFromJSONTyped,
  GetVaultMarketPredictionAccountResponseEligibilityToJSON,
} from './GetVaultMarketPredictionAccountResponseEligibility.ts';
import {
  GetVaultMarketPredictionAccountResponsePractice,
  GetVaultMarketPredictionAccountResponsePracticeFromJSON,
  GetVaultMarketPredictionAccountResponsePracticeFromJSONTyped,
  GetVaultMarketPredictionAccountResponsePracticeToJSON,
} from './GetVaultMarketPredictionAccountResponsePractice.ts';
import {
  GetVaultMarketPredictionLimitResponse,
  GetVaultMarketPredictionLimitResponseFromJSON,
  GetVaultMarketPredictionLimitResponseFromJSONTyped,
  GetVaultMarketPredictionLimitResponseToJSON,
} from './GetVaultMarketPredictionLimitResponse.ts';
import {
  GetVaultMarketPredictionVenueResponse,
  GetVaultMarketPredictionVenueResponseFromJSON,
  GetVaultMarketPredictionVenueResponseFromJSONTyped,
  GetVaultMarketPredictionVenueResponseToJSON,
} from './GetVaultMarketPredictionVenueResponse.ts';

export interface GetVaultMarketPredictionAccountResponse {
  venue: GetVaultMarketPredictionVenueResponse;
  account?: GetVaultMarketPredictionAccountResponseAccount | null;
  termsVersion?: string | null;
  termsAccepted: boolean;
  eligibility?: GetVaultMarketPredictionAccountResponseEligibility | null;
  limits: GetVaultMarketPredictionLimitResponse;
  practice: GetVaultMarketPredictionAccountResponsePractice;
}

export function GetVaultMarketPredictionAccountResponseFromJSON(json: any): GetVaultMarketPredictionAccountResponse {
  return GetVaultMarketPredictionAccountResponseFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionAccountResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionAccountResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'venue': GetVaultMarketPredictionVenueResponseFromJSON(json['venue']),
    'account': !exists(json, 'account') ? undefined : GetVaultMarketPredictionAccountResponseAccountFromJSON(json['account']),
    'termsVersion': !exists(json, 'termsVersion') ? undefined : json['termsVersion'],
    'termsAccepted': json['termsAccepted'],
    'eligibility': !exists(json, 'eligibility') ? undefined : GetVaultMarketPredictionAccountResponseEligibilityFromJSON(json['eligibility']),
    'limits': GetVaultMarketPredictionLimitResponseFromJSON(json['limits']),
    'practice': GetVaultMarketPredictionAccountResponsePracticeFromJSON(json['practice']),
  };
}

export function GetVaultMarketPredictionAccountResponseToJSON(value?: GetVaultMarketPredictionAccountResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'venue': GetVaultMarketPredictionVenueResponseToJSON(value.venue),
    'account': GetVaultMarketPredictionAccountResponseAccountToJSON(value.account),
    'termsVersion': value.termsVersion,
    'termsAccepted': value.termsAccepted,
    'eligibility': GetVaultMarketPredictionAccountResponseEligibilityToJSON(value.eligibility),
    'limits': GetVaultMarketPredictionLimitResponseToJSON(value.limits),
    'practice': GetVaultMarketPredictionAccountResponsePracticeToJSON(value.practice),
  };
}

