import { GetVaultMarketHallLoanResponseEligible, GetVaultMarketHallLoanResponseEligibleFromJSON, GetVaultMarketHallLoanResponseEligibleToJSON } from './GetVaultMarketHallLoanResponseEligible.ts';
import { GetVaultMarketHallLoanResponseExhibition, GetVaultMarketHallLoanResponseExhibitionFromJSON, GetVaultMarketHallLoanResponseExhibitionToJSON } from './GetVaultMarketHallLoanResponseExhibition.ts';
import { GetVaultMarketHallLoanResponseLoans, GetVaultMarketHallLoanResponseLoansFromJSON, GetVaultMarketHallLoanResponseLoansToJSON } from './GetVaultMarketHallLoanResponseLoans.ts';
import { GetVaultMarketHallLoanResponseReputation, GetVaultMarketHallLoanResponseReputationFromJSON, GetVaultMarketHallLoanResponseReputationToJSON } from './GetVaultMarketHallLoanResponseReputation.ts';
import { GetVaultMarketHallLoanResponseRules, GetVaultMarketHallLoanResponseRulesFromJSON, GetVaultMarketHallLoanResponseRulesToJSON } from './GetVaultMarketHallLoanResponseRules.ts';
export interface GetVaultMarketHallLoanResponse {
	exhibition: GetVaultMarketHallLoanResponseExhibition;
	rules: GetVaultMarketHallLoanResponseRules;
	reputation: GetVaultMarketHallLoanResponseReputation;
	loans: Array<GetVaultMarketHallLoanResponseLoans>;
	eligible: Array<GetVaultMarketHallLoanResponseEligible>;
}
export function GetVaultMarketHallLoanResponseFromJSON(json: any): GetVaultMarketHallLoanResponse {
	return GetVaultMarketHallLoanResponseFromJSONTyped(json, false);
}
export function GetVaultMarketHallLoanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHallLoanResponse {
	if (json == null) return json;
	return {
		'exhibition': GetVaultMarketHallLoanResponseExhibitionFromJSON(json['exhibition']),
		'rules': GetVaultMarketHallLoanResponseRulesFromJSON(json['rules']),
		'reputation': GetVaultMarketHallLoanResponseReputationFromJSON(json['reputation']),
		'loans': ((json['loans'] as Array<any>).map(GetVaultMarketHallLoanResponseLoansFromJSON)),
		'eligible': ((json['eligible'] as Array<any>).map(GetVaultMarketHallLoanResponseEligibleFromJSON)),
	};
}
export function GetVaultMarketHallLoanResponseToJSON(value?: GetVaultMarketHallLoanResponse | null): any {
	if (value == null) return value;
	return {
		'exhibition': GetVaultMarketHallLoanResponseExhibitionToJSON(value.exhibition),
		'rules': GetVaultMarketHallLoanResponseRulesToJSON(value.rules),
		'reputation': GetVaultMarketHallLoanResponseReputationToJSON(value.reputation),
		'loans': ((value.loans as Array<any>).map(GetVaultMarketHallLoanResponseLoansToJSON)),
		'eligible': ((value.eligible as Array<any>).map(GetVaultMarketHallLoanResponseEligibleToJSON)),
	};
}
