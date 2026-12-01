import { AccountIdLabel, AccountIdLabelFromJSON, AccountIdLabelToJSON } from '../common/AccountIdLabel.ts';
import { GetVaultMarketTcaResponseItems, GetVaultMarketTcaResponseItemsFromJSON, GetVaultMarketTcaResponseItemsToJSON } from './GetVaultMarketTcaResponseItems.ts';
import { GetVaultMarketTcaResponseOptions, GetVaultMarketTcaResponseOptionsFromJSON, GetVaultMarketTcaResponseOptionsToJSON } from './GetVaultMarketTcaResponseOptions.ts';
import { GetVaultMarketTcaResponseSummary, GetVaultMarketTcaResponseSummaryFromJSON, GetVaultMarketTcaResponseSummaryToJSON } from './GetVaultMarketTcaResponseSummary.ts';
export interface GetVaultMarketTcaResponse {
	account: AccountIdLabel;
	from: string;
	to: string;
	summary: GetVaultMarketTcaResponseSummary;
	items: Array<GetVaultMarketTcaResponseItems>;
	options: GetVaultMarketTcaResponseOptions;
	note: string;
}
export function GetVaultMarketTcaResponseFromJSON(json: any): GetVaultMarketTcaResponse {
	return GetVaultMarketTcaResponseFromJSONTyped(json, false);
}
export function GetVaultMarketTcaResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTcaResponse {
	if (json == null) return json;
	return {
		'account': AccountIdLabelFromJSON(json['account']),
		'from': json['from'],
		'to': json['to'],
		'summary': GetVaultMarketTcaResponseSummaryFromJSON(json['summary']),
		'items': ((json['items'] as Array<any>).map(GetVaultMarketTcaResponseItemsFromJSON)),
		'options': GetVaultMarketTcaResponseOptionsFromJSON(json['options']),
		'note': json['note'],
	};
}
export function GetVaultMarketTcaResponseToJSON(value?: GetVaultMarketTcaResponse | null): any {
	if (value == null) return value;
	return {
		'account': AccountIdLabelToJSON(value.account),
		'from': value.from,
		'to': value.to,
		'summary': GetVaultMarketTcaResponseSummaryToJSON(value.summary),
		'items': ((value.items as Array<any>).map(GetVaultMarketTcaResponseItemsToJSON)),
		'options': GetVaultMarketTcaResponseOptionsToJSON(value.options),
		'note': value.note,
	};
}
