import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketRiskReportResponseCounterparty {
  note: string;
  loans: any | null;
  byState: any | null;
  collateralCoverageBps?: any | null;
  insurance: any | null;
  lentValueCents?: number;
  collateralCents?: number;
}

export function GetVaultMarketRiskReportResponseCounterpartyFromJSON(json: any): GetVaultMarketRiskReportResponseCounterparty {
  return GetVaultMarketRiskReportResponseCounterpartyFromJSONTyped(json, false);
}

export function GetVaultMarketRiskReportResponseCounterpartyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseCounterparty {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'note': json['note'],
    'loans': json['loans'],
    'byState': json['byState'],
    'collateralCoverageBps': !exists(json, 'collateralCoverageBps') ? undefined : json['collateralCoverageBps'],
    'insurance': json['insurance'],
    'lentValueCents': !exists(json, 'lentValueCents') ? undefined : json['lentValueCents'],
    'collateralCents': !exists(json, 'collateralCents') ? undefined : json['collateralCents'],
  };
}

export function GetVaultMarketRiskReportResponseCounterpartyToJSON(value?: GetVaultMarketRiskReportResponseCounterparty | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'note': value.note,
    'loans': value.loans,
    'byState': value.byState,
    'collateralCoverageBps': value.collateralCoverageBps,
    'insurance': value.insurance,
    'lentValueCents': value.lentValueCents,
    'collateralCents': value.collateralCents,
  };
}

