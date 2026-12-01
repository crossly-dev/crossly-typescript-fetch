import { CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount, CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSON, CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountToJSON } from './CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount.ts';
import { GetVaultMarketNavResponseTotals, GetVaultMarketNavResponseTotalsFromJSON, GetVaultMarketNavResponseTotalsToJSON } from './GetVaultMarketNavResponseTotals.ts';
import { GetVaultMarketRiskReportResponseConcentration, GetVaultMarketRiskReportResponseConcentrationFromJSON, GetVaultMarketRiskReportResponseConcentrationToJSON } from './GetVaultMarketRiskReportResponseConcentration.ts';
import { GetVaultMarketRiskReportResponseCounterparty, GetVaultMarketRiskReportResponseCounterpartyFromJSON, GetVaultMarketRiskReportResponseCounterpartyToJSON } from './GetVaultMarketRiskReportResponseCounterparty.ts';
import { GetVaultMarketRiskReportResponseLvar, GetVaultMarketRiskReportResponseLvarFromJSON, GetVaultMarketRiskReportResponseLvarToJSON } from './GetVaultMarketRiskReportResponseLvar.ts';
import { GetVaultMarketRiskReportResponsePartnerDcm, GetVaultMarketRiskReportResponsePartnerDcmFromJSON, GetVaultMarketRiskReportResponsePartnerDcmToJSON } from './GetVaultMarketRiskReportResponsePartnerDcm.ts';
import { GetVaultMarketRiskReportResponseStress, GetVaultMarketRiskReportResponseStressFromJSON, GetVaultMarketRiskReportResponseStressToJSON } from './GetVaultMarketRiskReportResponseStress.ts';
import { GetVaultMarketRiskReportResponseVar, GetVaultMarketRiskReportResponseVarFromJSON, GetVaultMarketRiskReportResponseVarToJSON } from './GetVaultMarketRiskReportResponseVar.ts';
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
	if (json == null) return json;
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
	if (value == null) return value;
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
