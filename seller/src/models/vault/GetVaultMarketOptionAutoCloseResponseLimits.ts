import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionAutoCloseResponseLimits {
  /**
   * The window a user may choose: close this many minutes before expiry (before the 15-minute freeze).
   */
  minMinutes: number;
  maxMinutes: number;
  defaultMinutes: number;
  /**
   * The closing order may give up at most this share of the reference price (a marketable limit, never a market order).
   */
  maxSlippageBps: number;
}

export function GetVaultMarketOptionAutoCloseResponseLimitsFromJSON(json: any): GetVaultMarketOptionAutoCloseResponseLimits {
  return GetVaultMarketOptionAutoCloseResponseLimitsFromJSONTyped(json, false);
}

export function GetVaultMarketOptionAutoCloseResponseLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAutoCloseResponseLimits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minMinutes': json['minMinutes'],
    'maxMinutes': json['maxMinutes'],
    'defaultMinutes': json['defaultMinutes'],
    'maxSlippageBps': json['maxSlippageBps'],
  };
}

export function GetVaultMarketOptionAutoCloseResponseLimitsToJSON(value?: GetVaultMarketOptionAutoCloseResponseLimits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minMinutes': value.minMinutes,
    'maxMinutes': value.maxMinutes,
    'defaultMinutes': value.defaultMinutes,
    'maxSlippageBps': value.maxSlippageBps,
  };
}

