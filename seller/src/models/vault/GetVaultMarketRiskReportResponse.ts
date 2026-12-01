import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount,
  CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSON,
  CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSONTyped,
  CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountToJSON,
} from './CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount.ts';
import {
  GetVaultMarketNavResponseTotals,
  GetVaultMarketNavResponseTotalsFromJSON,
  GetVaultMarketNavResponseTotalsFromJSONTyped,
  GetVaultMarketNavResponseTotalsToJSON,
} from './GetVaultMarketNavResponseTotals.ts';
import {
  GetVaultMarketRiskReportResponseConcentration,
  GetVaultMarketRiskReportResponseConcentrationFromJSON,
  GetVaultMarketRiskReportResponseConcentrationFromJSONTyped,
  GetVaultMarketRiskReportResponseConcentrationToJSON,
} from './GetVaultMarketRiskReportResponseConcentration.ts';
import {
  GetVaultMarketRiskReportResponseCounterparty,
  GetVaultMarketRiskReportResponseCounterpartyFromJSON,
  GetVaultMarketRiskReportResponseCounterpartyFromJSONTyped,
  GetVaultMarketRiskReportResponseCounterpartyToJSON,
} from './GetVaultMarketRiskReportResponseCounterparty.ts';
import {
  GetVaultMarketRiskReportResponseLvar,
  GetVaultMarketRiskReportResponseLvarFromJSON,
  GetVaultMarketRiskReportResponseLvarFromJSONTyped,
  GetVaultMarketRiskReportResponseLvarToJSON,
} from './GetVaultMarketRiskReportResponseLvar.ts';
import {
  GetVaultMarketRiskReportResponsePartnerDcm,
  GetVaultMarketRiskReportResponsePartnerDcmFromJSON,
  GetVaultMarketRiskReportResponsePartnerDcmFromJSONTyped,
  GetVaultMarketRiskReportResponsePartnerDcmToJSON,
} from './GetVaultMarketRiskReportResponsePartnerDcm.ts';
import {
  GetVaultMarketRiskReportResponseStress,
  GetVaultMarketRiskReportResponseStressFromJSON,
  GetVaultMarketRiskReportResponseStressFromJSONTyped,
  GetVaultMarketRiskReportResponseStressToJSON,
} from './GetVaultMarketRiskReportResponseStress.ts';
import {
  GetVaultMarketRiskReportResponseVar,
  GetVaultMarketRiskReportResponseVarFromJSON,
  GetVaultMarketRiskReportResponseVarFromJSONTyped,
  GetVaultMarketRiskReportResponseVarToJSON,
} from './GetVaultMarketRiskReportResponseVar.ts';

export interface GetVaultMarketRiskReportResponse {
  account: CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount;
  asOf: string;
  nav: GetVaultMarketNavResponseTotals;
  _var: GetVaultMarketRiskReportResponseVar;
  lvar: GetVaultMarketRiskReportResponseLvar;
  stress: GetVaultMarketRiskReportResponseStress;
  concentration: GetVaultMarketRiskReportResponseConcentration;
  counterparty: GetVaultMarketRiskReportResponseCounterparty;
  partnerDcm: GetVaultMarketRiskReportResponsePartnerDcm;
}

export function GetVaultMarketRiskReportResponseFromJSON(json: any): GetVaultMarketRiskReportResponse {
  return GetVaultMarketRiskReportResponseFromJSONTyped(json, false);
}

export function GetVaultMarketRiskReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'account': CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSON(json['account']),
    'asOf': json['asOf'],
    'nav': GetVaultMarketNavResponseTotalsFromJSON(json['nav']),
    '_var': GetVaultMarketRiskReportResponseVarFromJSON(json['var']),
    'lvar': GetVaultMarketRiskReportResponseLvarFromJSON(json['lvar']),
    'stress': GetVaultMarketRiskReportResponseStressFromJSON(json['stress']),
    'concentration': GetVaultMarketRiskReportResponseConcentrationFromJSON(json['concentration']),
    'counterparty': GetVaultMarketRiskReportResponseCounterpartyFromJSON(json['counterparty']),
    'partnerDcm': GetVaultMarketRiskReportResponsePartnerDcmFromJSON(json['partnerDcm']),
  };
}

export function GetVaultMarketRiskReportResponseToJSON(value?: GetVaultMarketRiskReportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'account': CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountToJSON(value.account),
    'asOf': value.asOf,
    'nav': GetVaultMarketNavResponseTotalsToJSON(value.nav),
    'var': GetVaultMarketRiskReportResponseVarToJSON(value._var),
    'lvar': GetVaultMarketRiskReportResponseLvarToJSON(value.lvar),
    'stress': GetVaultMarketRiskReportResponseStressToJSON(value.stress),
    'concentration': GetVaultMarketRiskReportResponseConcentrationToJSON(value.concentration),
    'counterparty': GetVaultMarketRiskReportResponseCounterpartyToJSON(value.counterparty),
    'partnerDcm': GetVaultMarketRiskReportResponsePartnerDcmToJSON(value.partnerDcm),
  };
}

