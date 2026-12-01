import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketRiskReportResponsePartnerDcmByCategory {
  categorySlug: string;
  category: string;
  vaultExposureCents: number;
  partnerNotionalCents: number;
  netCents: number;
  /**
   * Share of the vault exposure the partner side offsets (opposite signs only).
   */
  offsetBps?: number | null;
  /**
   * P&L of the category scenario: vault, partner and both together.
   */
  scenario: { [key: string]: any; };
}

export function GetVaultMarketRiskReportResponsePartnerDcmByCategoryFromJSON(json: any): GetVaultMarketRiskReportResponsePartnerDcmByCategory {
  return GetVaultMarketRiskReportResponsePartnerDcmByCategoryFromJSONTyped(json, false);
}

export function GetVaultMarketRiskReportResponsePartnerDcmByCategoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponsePartnerDcmByCategory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'categorySlug': json['categorySlug'],
    'category': json['category'],
    'vaultExposureCents': json['vaultExposureCents'],
    'partnerNotionalCents': json['partnerNotionalCents'],
    'netCents': json['netCents'],
    'offsetBps': !exists(json, 'offsetBps') ? undefined : json['offsetBps'],
    'scenario': json['scenario'],
  };
}

export function GetVaultMarketRiskReportResponsePartnerDcmByCategoryToJSON(value?: GetVaultMarketRiskReportResponsePartnerDcmByCategory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'categorySlug': value.categorySlug,
    'category': value.category,
    'vaultExposureCents': value.vaultExposureCents,
    'partnerNotionalCents': value.partnerNotionalCents,
    'netCents': value.netCents,
    'offsetBps': value.offsetBps,
    'scenario': value.scenario,
  };
}

