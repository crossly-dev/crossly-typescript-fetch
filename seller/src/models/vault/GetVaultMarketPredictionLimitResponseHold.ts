import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionLimitResponseHold {
  until: string;
  reason?: string | null;
}

export function GetVaultMarketPredictionLimitResponseHoldFromJSON(json: any): GetVaultMarketPredictionLimitResponseHold {
  return GetVaultMarketPredictionLimitResponseHoldFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionLimitResponseHoldFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionLimitResponseHold {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'until': json['until'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function GetVaultMarketPredictionLimitResponseHoldToJSON(value?: GetVaultMarketPredictionLimitResponseHold | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'until': value.until,
    'reason': value.reason,
  };
}

