import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketMmResponseRulesLpCoverageBps,
  GetVaultMarketMmResponseRulesLpCoverageBpsFromJSON,
  GetVaultMarketMmResponseRulesLpCoverageBpsFromJSONTyped,
  GetVaultMarketMmResponseRulesLpCoverageBpsToJSON,
} from './GetVaultMarketMmResponseRulesLpCoverageBps.ts';
import {
  GetVaultMarketMmResponseRulesSpreadCapBps,
  GetVaultMarketMmResponseRulesSpreadCapBpsFromJSON,
  GetVaultMarketMmResponseRulesSpreadCapBpsFromJSONTyped,
  GetVaultMarketMmResponseRulesSpreadCapBpsToJSON,
} from './GetVaultMarketMmResponseRulesSpreadCapBps.ts';

export interface GetVaultMarketMmResponseRules {
  spreadCapBps: GetVaultMarketMmResponseRulesSpreadCapBps;
  dmmUptimeBps: GetVaultMarketMmResponseRulesSpreadCapBps;
  lpCoverageBps: GetVaultMarketMmResponseRulesLpCoverageBps;
  rfqAnswerSeconds: number;
  rfqAnswerRateBps: number;
}

export function GetVaultMarketMmResponseRulesFromJSON(json: any): GetVaultMarketMmResponseRules {
  return GetVaultMarketMmResponseRulesFromJSONTyped(json, false);
}

export function GetVaultMarketMmResponseRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMmResponseRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'spreadCapBps': GetVaultMarketMmResponseRulesSpreadCapBpsFromJSON(json['spreadCapBps']),
    'dmmUptimeBps': GetVaultMarketMmResponseRulesSpreadCapBpsFromJSON(json['dmmUptimeBps']),
    'lpCoverageBps': GetVaultMarketMmResponseRulesLpCoverageBpsFromJSON(json['lpCoverageBps']),
    'rfqAnswerSeconds': json['rfqAnswerSeconds'],
    'rfqAnswerRateBps': json['rfqAnswerRateBps'],
  };
}

export function GetVaultMarketMmResponseRulesToJSON(value?: GetVaultMarketMmResponseRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'spreadCapBps': GetVaultMarketMmResponseRulesSpreadCapBpsToJSON(value.spreadCapBps),
    'dmmUptimeBps': GetVaultMarketMmResponseRulesSpreadCapBpsToJSON(value.dmmUptimeBps),
    'lpCoverageBps': GetVaultMarketMmResponseRulesLpCoverageBpsToJSON(value.lpCoverageBps),
    'rfqAnswerSeconds': value.rfqAnswerSeconds,
    'rfqAnswerRateBps': value.rfqAnswerRateBps,
  };
}

