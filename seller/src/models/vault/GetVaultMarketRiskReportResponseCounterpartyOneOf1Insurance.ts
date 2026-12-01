import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketRiskReportResponseCounterpartyOneOf1Insurance {
  availableCents: number;
  venueLentAtOpenCents: number;
  coverageOfVenueBps?: number | null;
  coverageOfYoursBps?: number | null;
}

export function GetVaultMarketRiskReportResponseCounterpartyOneOf1InsuranceFromJSON(json: any): GetVaultMarketRiskReportResponseCounterpartyOneOf1Insurance {
  return GetVaultMarketRiskReportResponseCounterpartyOneOf1InsuranceFromJSONTyped(json, false);
}

export function GetVaultMarketRiskReportResponseCounterpartyOneOf1InsuranceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseCounterpartyOneOf1Insurance {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'availableCents': json['availableCents'],
    'venueLentAtOpenCents': json['venueLentAtOpenCents'],
    'coverageOfVenueBps': !exists(json, 'coverageOfVenueBps') ? undefined : json['coverageOfVenueBps'],
    'coverageOfYoursBps': !exists(json, 'coverageOfYoursBps') ? undefined : json['coverageOfYoursBps'],
  };
}

export function GetVaultMarketRiskReportResponseCounterpartyOneOf1InsuranceToJSON(value?: GetVaultMarketRiskReportResponseCounterpartyOneOf1Insurance | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'availableCents': value.availableCents,
    'venueLentAtOpenCents': value.venueLentAtOpenCents,
    'coverageOfVenueBps': value.coverageOfVenueBps,
    'coverageOfYoursBps': value.coverageOfYoursBps,
  };
}

