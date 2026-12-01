import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketDcmOptionsInputResponseGridCall,
  GetVaultMarketDcmOptionsInputResponseGridCallFromJSON,
  GetVaultMarketDcmOptionsInputResponseGridCallFromJSONTyped,
  GetVaultMarketDcmOptionsInputResponseGridCallToJSON,
} from './GetVaultMarketDcmOptionsInputResponseGridCall.ts';

export interface GetVaultMarketDcmOptionsInputResponseGrid {
  expiryDays: number;
  strikePct: number;
  strike: number;
  /**
   * One-standard-deviation move to expiry, in bps of the forward.
   */
  sdMoveBps: number;
  call?: GetVaultMarketDcmOptionsInputResponseGridCall | null;
  put?: GetVaultMarketDcmOptionsInputResponseGridCall | null;
}

export function GetVaultMarketDcmOptionsInputResponseGridFromJSON(json: any): GetVaultMarketDcmOptionsInputResponseGrid {
  return GetVaultMarketDcmOptionsInputResponseGridFromJSONTyped(json, false);
}

export function GetVaultMarketDcmOptionsInputResponseGridFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmOptionsInputResponseGrid {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'expiryDays': json['expiryDays'],
    'strikePct': json['strikePct'],
    'strike': json['strike'],
    'sdMoveBps': json['sdMoveBps'],
    'call': !exists(json, 'call') ? undefined : GetVaultMarketDcmOptionsInputResponseGridCallFromJSON(json['call']),
    'put': !exists(json, 'put') ? undefined : GetVaultMarketDcmOptionsInputResponseGridCallFromJSON(json['put']),
  };
}

export function GetVaultMarketDcmOptionsInputResponseGridToJSON(value?: GetVaultMarketDcmOptionsInputResponseGrid | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'expiryDays': value.expiryDays,
    'strikePct': value.strikePct,
    'strike': value.strike,
    'sdMoveBps': value.sdMoveBps,
    'call': GetVaultMarketDcmOptionsInputResponseGridCallToJSON(value.call),
    'put': GetVaultMarketDcmOptionsInputResponseGridCallToJSON(value.put),
  };
}

