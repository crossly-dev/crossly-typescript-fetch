import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketPredictionLimitResponseHold,
  GetVaultMarketPredictionLimitResponseHoldFromJSON,
  GetVaultMarketPredictionLimitResponseHoldFromJSONTyped,
  GetVaultMarketPredictionLimitResponseHoldToJSON,
} from './GetVaultMarketPredictionLimitResponseHold.ts';
import {
  GetVaultMarketPredictionLimitResponsePending,
  GetVaultMarketPredictionLimitResponsePendingFromJSON,
  GetVaultMarketPredictionLimitResponsePendingFromJSONTyped,
  GetVaultMarketPredictionLimitResponsePendingToJSON,
} from './GetVaultMarketPredictionLimitResponsePending.ts';

export interface GetVaultMarketPredictionLimitResponse {
  /**
   * Cents a day the user may lose (realised + fees + cost of contracts bought); null = none set.
   */
  dailyLossLimitCents?: number | null;
  /**
   * Excluded until (ISO); 'forever' = permanent until a raise after the delay.
   */
  excludedUntil?: string | null;
  pending?: GetVaultMarketPredictionLimitResponsePending | null;
  hold?: GetVaultMarketPredictionLimitResponseHold | null;
}

export function GetVaultMarketPredictionLimitResponseFromJSON(json: any): GetVaultMarketPredictionLimitResponse {
  return GetVaultMarketPredictionLimitResponseFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionLimitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionLimitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dailyLossLimitCents': !exists(json, 'dailyLossLimitCents') ? undefined : json['dailyLossLimitCents'],
    'excludedUntil': !exists(json, 'excludedUntil') ? undefined : json['excludedUntil'],
    'pending': !exists(json, 'pending') ? undefined : GetVaultMarketPredictionLimitResponsePendingFromJSON(json['pending']),
    'hold': !exists(json, 'hold') ? undefined : GetVaultMarketPredictionLimitResponseHoldFromJSON(json['hold']),
  };
}

export function GetVaultMarketPredictionLimitResponseToJSON(value?: GetVaultMarketPredictionLimitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'dailyLossLimitCents': value.dailyLossLimitCents,
    'excludedUntil': value.excludedUntil,
    'pending': GetVaultMarketPredictionLimitResponsePendingToJSON(value.pending),
    'hold': GetVaultMarketPredictionLimitResponseHoldToJSON(value.hold),
  };
}

