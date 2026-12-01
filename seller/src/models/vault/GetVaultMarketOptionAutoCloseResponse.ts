import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketOptionAutoCloseResponseLimits,
  GetVaultMarketOptionAutoCloseResponseLimitsFromJSON,
  GetVaultMarketOptionAutoCloseResponseLimitsFromJSONTyped,
  GetVaultMarketOptionAutoCloseResponseLimitsToJSON,
} from './GetVaultMarketOptionAutoCloseResponseLimits.ts';

export interface GetVaultMarketOptionAutoCloseResponse {
  limits: GetVaultMarketOptionAutoCloseResponseLimits;
  enabled: boolean;
  minutesBefore: number;
  onlyItm: boolean;
  maxSlippageBps: number;
  saved: boolean;
}

export function GetVaultMarketOptionAutoCloseResponseFromJSON(json: any): GetVaultMarketOptionAutoCloseResponse {
  return GetVaultMarketOptionAutoCloseResponseFromJSONTyped(json, false);
}

export function GetVaultMarketOptionAutoCloseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAutoCloseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'limits': GetVaultMarketOptionAutoCloseResponseLimitsFromJSON(json['limits']),
    'enabled': json['enabled'],
    'minutesBefore': json['minutesBefore'],
    'onlyItm': json['onlyItm'],
    'maxSlippageBps': json['maxSlippageBps'],
    'saved': json['saved'],
  };
}

export function GetVaultMarketOptionAutoCloseResponseToJSON(value?: GetVaultMarketOptionAutoCloseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'limits': GetVaultMarketOptionAutoCloseResponseLimitsToJSON(value.limits),
    'enabled': value.enabled,
    'minutesBefore': value.minutesBefore,
    'onlyItm': value.onlyItm,
    'maxSlippageBps': value.maxSlippageBps,
    'saved': value.saved,
  };
}

