import { AccountIdLabel, AccountIdLabelFromJSON, AccountIdLabelToJSON } from '../common/AccountIdLabel.ts';
import { GetVaultMarketStatementResponseMonths, GetVaultMarketStatementResponseMonthsFromJSON, GetVaultMarketStatementResponseMonthsToJSON } from './GetVaultMarketStatementResponseMonths.ts';
export interface GetVaultMarketStatementResponse {
	account: AccountIdLabel;
	months: Array<GetVaultMarketStatementResponseMonths>;
}
export function GetVaultMarketStatementResponseFromJSON(json: any): GetVaultMarketStatementResponse {
	return GetVaultMarketStatementResponseFromJSONTyped(json, false);
}
export function GetVaultMarketStatementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketStatementResponse {
	if (json == null) return json;
	return {
		'account': AccountIdLabelFromJSON(json['account']),
		'months': ((json['months'] as Array<any>).map(GetVaultMarketStatementResponseMonthsFromJSON)),
	};
}
export function GetVaultMarketStatementResponseToJSON(value?: GetVaultMarketStatementResponse | null): any {
	if (value == null) return value;
	return {
		'account': AccountIdLabelToJSON(value.account),
		'months': ((value.months as Array<any>).map(GetVaultMarketStatementResponseMonthsToJSON)),
	};
}
