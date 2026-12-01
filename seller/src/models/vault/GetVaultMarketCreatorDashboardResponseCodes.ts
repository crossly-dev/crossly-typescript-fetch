import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketCreatorDashboardResponseCodes {
  id: string;
  code: string;
  label?: string | null;
  active: boolean;
  vaultEligible: boolean;
  tradersAttributed: number;
  tradersEarning: number;
  shareLink: string;
}

export function GetVaultMarketCreatorDashboardResponseCodesFromJSON(json: any): GetVaultMarketCreatorDashboardResponseCodes {
  return GetVaultMarketCreatorDashboardResponseCodesFromJSONTyped(json, false);
}

export function GetVaultMarketCreatorDashboardResponseCodesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCreatorDashboardResponseCodes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'code': json['code'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'active': json['active'],
    'vaultEligible': json['vaultEligible'],
    'tradersAttributed': json['tradersAttributed'],
    'tradersEarning': json['tradersEarning'],
    'shareLink': json['shareLink'],
  };
}

export function GetVaultMarketCreatorDashboardResponseCodesToJSON(value?: GetVaultMarketCreatorDashboardResponseCodes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'code': value.code,
    'label': value.label,
    'active': value.active,
    'vaultEligible': value.vaultEligible,
    'tradersAttributed': value.tradersAttributed,
    'tradersEarning': value.tradersEarning,
    'shareLink': value.shareLink,
  };
}

