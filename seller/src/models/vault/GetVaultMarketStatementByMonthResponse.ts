import { exists } from '../../runtime.ts';
import { CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount, CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSON, CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountToJSON } from './CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount.ts';
import { GetVaultMarketStatementByMonthResponseOneOf1Fees, GetVaultMarketStatementByMonthResponseOneOf1FeesFromJSON, GetVaultMarketStatementByMonthResponseOneOf1FeesToJSON } from './GetVaultMarketStatementByMonthResponseOneOf1Fees.ts';
import { GetVaultMarketStatementByMonthResponseOneOf1Holdings, GetVaultMarketStatementByMonthResponseOneOf1HoldingsFromJSON, GetVaultMarketStatementByMonthResponseOneOf1HoldingsToJSON } from './GetVaultMarketStatementByMonthResponseOneOf1Holdings.ts';
import { GetVaultMarketStatementByMonthResponseOneOf1Summary, GetVaultMarketStatementByMonthResponseOneOf1SummaryFromJSON, GetVaultMarketStatementByMonthResponseOneOf1SummaryToJSON } from './GetVaultMarketStatementByMonthResponseOneOf1Summary.ts';
import { ListVaultMarketConfirmationsItem, ListVaultMarketConfirmationsItemFromJSON, ListVaultMarketConfirmationsItemToJSON } from './ListVaultMarketConfirmationsItem.ts';
export interface GetVaultMarketStatementByMonthResponse {
	frozen: boolean;
	hash: any | null;
	generatedAt: string;
	account?: CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount;
	month?: string;
	from?: string;
	to?: string;
	holdingsAsOf?: string;
	provisional?: boolean;
	summary?: GetVaultMarketStatementByMonthResponseOneOf1Summary;
	holdings?: Array<GetVaultMarketStatementByMonthResponseOneOf1Holdings>;
	loansOut?: Array<{ [key: string]: any; }>;
	positions?: Array<{ [key: string]: any; }>;
	pledges?: Array<{ [key: string]: any; }>;
	activity?: Array<ListVaultMarketConfirmationsItem>;
	fees?: GetVaultMarketStatementByMonthResponseOneOf1Fees;
	cash?: any | null;
	notes?: Array<string>;
}
export function GetVaultMarketStatementByMonthResponseFromJSON(json: any): GetVaultMarketStatementByMonthResponse {
	return GetVaultMarketStatementByMonthResponseFromJSONTyped(json, false);
}
export function GetVaultMarketStatementByMonthResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketStatementByMonthResponse {
	if (json == null) return json;
	return {
		'frozen': json['frozen'],
		'hash': json['hash'],
		'generatedAt': json['generatedAt'],
		'account': !exists(json, 'account') ? undefined : CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSON(json['account']),
		'month': json['month'] ?? undefined,
		'from': json['from'] ?? undefined,
		'to': json['to'] ?? undefined,
		'holdingsAsOf': json['holdingsAsOf'] ?? undefined,
		'provisional': json['provisional'] ?? undefined,
		'summary': !exists(json, 'summary') ? undefined : GetVaultMarketStatementByMonthResponseOneOf1SummaryFromJSON(json['summary']),
		'holdings': !exists(json, 'holdings') ? undefined : ((json['holdings'] as Array<any>).map(GetVaultMarketStatementByMonthResponseOneOf1HoldingsFromJSON)),
		'loansOut': json['loansOut'] ?? undefined,
		'positions': json['positions'] ?? undefined,
		'pledges': json['pledges'] ?? undefined,
		'activity': !exists(json, 'activity') ? undefined : ((json['activity'] as Array<any>).map(ListVaultMarketConfirmationsItemFromJSON)),
		'fees': !exists(json, 'fees') ? undefined : GetVaultMarketStatementByMonthResponseOneOf1FeesFromJSON(json['fees']),
		'cash': json['cash'] ?? undefined,
		'notes': json['notes'] ?? undefined,
	};
}
export function GetVaultMarketStatementByMonthResponseToJSON(value?: GetVaultMarketStatementByMonthResponse | null): any {
	if (value == null) return value;
	return {
		'frozen': value.frozen,
		'hash': value.hash,
		'generatedAt': value.generatedAt,
		'account': CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountToJSON(value.account),
		'month': value.month,
		'from': value.from,
		'to': value.to,
		'holdingsAsOf': value.holdingsAsOf,
		'provisional': value.provisional,
		'summary': GetVaultMarketStatementByMonthResponseOneOf1SummaryToJSON(value.summary),
		'holdings': value.holdings === undefined ? undefined : ((value.holdings as Array<any>).map(GetVaultMarketStatementByMonthResponseOneOf1HoldingsToJSON)),
		'loansOut': value.loansOut,
		'positions': value.positions,
		'pledges': value.pledges,
		'activity': value.activity === undefined ? undefined : ((value.activity as Array<any>).map(ListVaultMarketConfirmationsItemToJSON)),
		'fees': GetVaultMarketStatementByMonthResponseOneOf1FeesToJSON(value.fees),
		'cash': value.cash,
		'notes': value.notes,
	};
}
