import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketP2pDashboardResponseRules {
  refinanceAuctionHours: number;
  maxAprBps: number;
  minPrincipalCents: number;
  maxPrincipalCents: number;
  callGraceHours: number;
  minPartialRepayCents: number;
  refiAuctionMinHours: number;
  refiAuctionMaxHours: number;
  refiAuctionDefaultHours: number;
}

export function GetVaultMarketP2pDashboardResponseRulesFromJSON(json: any): GetVaultMarketP2pDashboardResponseRules {
  return GetVaultMarketP2pDashboardResponseRulesFromJSONTyped(json, false);
}

export function GetVaultMarketP2pDashboardResponseRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketP2pDashboardResponseRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'refinanceAuctionHours': json['refinanceAuctionHours'],
    'maxAprBps': json['maxAprBps'],
    'minPrincipalCents': json['minPrincipalCents'],
    'maxPrincipalCents': json['maxPrincipalCents'],
    'callGraceHours': json['callGraceHours'],
    'minPartialRepayCents': json['minPartialRepayCents'],
    'refiAuctionMinHours': json['refiAuctionMinHours'],
    'refiAuctionMaxHours': json['refiAuctionMaxHours'],
    'refiAuctionDefaultHours': json['refiAuctionDefaultHours'],
  };
}

export function GetVaultMarketP2pDashboardResponseRulesToJSON(value?: GetVaultMarketP2pDashboardResponseRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'refinanceAuctionHours': value.refinanceAuctionHours,
    'maxAprBps': value.maxAprBps,
    'minPrincipalCents': value.minPrincipalCents,
    'maxPrincipalCents': value.maxPrincipalCents,
    'callGraceHours': value.callGraceHours,
    'minPartialRepayCents': value.minPartialRepayCents,
    'refiAuctionMinHours': value.refiAuctionMinHours,
    'refiAuctionMaxHours': value.refiAuctionMaxHours,
    'refiAuctionDefaultHours': value.refiAuctionDefaultHours,
  };
}

