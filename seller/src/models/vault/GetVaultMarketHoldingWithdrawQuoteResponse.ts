import { GetVaultMarketHoldingWithdrawQuoteResponseStandard, GetVaultMarketHoldingWithdrawQuoteResponseStandardFromJSON, GetVaultMarketHoldingWithdrawQuoteResponseStandardToJSON } from './GetVaultMarketHoldingWithdrawQuoteResponseStandard.ts';
export interface GetVaultMarketHoldingWithdrawQuoteResponse {
	id: string;
	standard: GetVaultMarketHoldingWithdrawQuoteResponseStandard;
	expedited: GetVaultMarketHoldingWithdrawQuoteResponseStandard;
}
export function GetVaultMarketHoldingWithdrawQuoteResponseFromJSON(json: any): GetVaultMarketHoldingWithdrawQuoteResponse {
	return GetVaultMarketHoldingWithdrawQuoteResponseFromJSONTyped(json, false);
}
export function GetVaultMarketHoldingWithdrawQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHoldingWithdrawQuoteResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'standard': GetVaultMarketHoldingWithdrawQuoteResponseStandardFromJSON(json['standard']),
		'expedited': GetVaultMarketHoldingWithdrawQuoteResponseStandardFromJSON(json['expedited']),
	};
}
export function GetVaultMarketHoldingWithdrawQuoteResponseToJSON(value?: GetVaultMarketHoldingWithdrawQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'standard': GetVaultMarketHoldingWithdrawQuoteResponseStandardToJSON(value.standard),
		'expedited': GetVaultMarketHoldingWithdrawQuoteResponseStandardToJSON(value.expedited),
	};
}
