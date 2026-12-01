import { exists, mapValues } from '../../runtime.ts';
/**
 * A raise waiting out its 24 hours.
 */
export interface GetVaultMarketPredictionLimitResponsePending {
  dailyLossLimitCents?: number | null;
  excludedUntil?: string | null;
  effectiveAt: string;
}

export function GetVaultMarketPredictionLimitResponsePendingFromJSON(json: any): GetVaultMarketPredictionLimitResponsePending {
  return GetVaultMarketPredictionLimitResponsePendingFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionLimitResponsePendingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionLimitResponsePending {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dailyLossLimitCents': !exists(json, 'dailyLossLimitCents') ? undefined : json['dailyLossLimitCents'],
    'excludedUntil': !exists(json, 'excludedUntil') ? undefined : json['excludedUntil'],
    'effectiveAt': json['effectiveAt'],
  };
}

export function GetVaultMarketPredictionLimitResponsePendingToJSON(value?: GetVaultMarketPredictionLimitResponsePending | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'dailyLossLimitCents': value.dailyLossLimitCents,
    'excludedUntil': value.excludedUntil,
    'effectiveAt': value.effectiveAt,
  };
}

