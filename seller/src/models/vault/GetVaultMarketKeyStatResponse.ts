import { GetVaultMarketKeyStatResponseGemRate, GetVaultMarketKeyStatResponseGemRateFromJSON, GetVaultMarketKeyStatResponseGemRateToJSON } from './GetVaultMarketKeyStatResponseGemRate.ts';
export interface GetVaultMarketKeyStatResponse {
	bookKey: string;
	gemRate: GetVaultMarketKeyStatResponseGemRate;
}
export function GetVaultMarketKeyStatResponseFromJSON(json: any): GetVaultMarketKeyStatResponse {
	return GetVaultMarketKeyStatResponseFromJSONTyped(json, false);
}
export function GetVaultMarketKeyStatResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketKeyStatResponse {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'gemRate': GetVaultMarketKeyStatResponseGemRateFromJSON(json['gemRate']),
	};
}
export function GetVaultMarketKeyStatResponseToJSON(value?: GetVaultMarketKeyStatResponse | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'gemRate': GetVaultMarketKeyStatResponseGemRateToJSON(value.gemRate),
	};
}
