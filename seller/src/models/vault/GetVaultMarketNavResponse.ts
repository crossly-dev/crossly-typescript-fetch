import { exists } from '../../runtime.ts';
import { CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount, CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSON, CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountToJSON } from './CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount.ts';
import { GetVaultMarketNavResponseHoldings, GetVaultMarketNavResponseHoldingsFromJSON, GetVaultMarketNavResponseHoldingsToJSON } from './GetVaultMarketNavResponseHoldings.ts';
import { GetVaultMarketNavResponseOptions, GetVaultMarketNavResponseOptionsFromJSON, GetVaultMarketNavResponseOptionsToJSON } from './GetVaultMarketNavResponseOptions.ts';
import { GetVaultMarketNavResponseTotals, GetVaultMarketNavResponseTotalsFromJSON, GetVaultMarketNavResponseTotalsToJSON } from './GetVaultMarketNavResponseTotals.ts';
export interface GetVaultMarketNavResponse {
	account: CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount;
	asOf: string;
	currency: string;
	totals: GetVaultMarketNavResponseTotals;
	holdings: Array<GetVaultMarketNavResponseHoldings>;
	options?: GetVaultMarketNavResponseOptions | null;
	policy: Array<string>;
}
export function GetVaultMarketNavResponseFromJSON(json: any): GetVaultMarketNavResponse {
	return GetVaultMarketNavResponseFromJSONTyped(json, false);
}
export function GetVaultMarketNavResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketNavResponse {
	if (json == null) return json;
	return {
		'account': CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSON(json['account']),
		'asOf': json['asOf'],
		'currency': json['currency'],
		'totals': GetVaultMarketNavResponseTotalsFromJSON(json['totals']),
		'holdings': ((json['holdings'] as Array<any>).map(GetVaultMarketNavResponseHoldingsFromJSON)),
		'options': !exists(json, 'options') ? undefined : GetVaultMarketNavResponseOptionsFromJSON(json['options']),
		'policy': json['policy'],
	};
}
export function GetVaultMarketNavResponseToJSON(value?: GetVaultMarketNavResponse | null): any {
	if (value == null) return value;
	return {
		'account': CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountToJSON(value.account),
		'asOf': value.asOf,
		'currency': value.currency,
		'totals': GetVaultMarketNavResponseTotalsToJSON(value.totals),
		'holdings': ((value.holdings as Array<any>).map(GetVaultMarketNavResponseHoldingsToJSON)),
		'options': GetVaultMarketNavResponseOptionsToJSON(value.options),
		'policy': value.policy,
	};
}
