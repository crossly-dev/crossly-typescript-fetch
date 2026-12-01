export interface GetVaultMarketAutoBuyResponse {
	explainer: string;
	autoBuy: any | null;
}
export function GetVaultMarketAutoBuyResponseFromJSON(json: any): GetVaultMarketAutoBuyResponse {
	return GetVaultMarketAutoBuyResponseFromJSONTyped(json, false);
}
export function GetVaultMarketAutoBuyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAutoBuyResponse {
	if (json == null) return json;
	return {
		'explainer': json['explainer'],
		'autoBuy': json['autoBuy'],
	};
}
export function GetVaultMarketAutoBuyResponseToJSON(value?: GetVaultMarketAutoBuyResponse | null): any {
	if (value == null) return value;
	return {
		'explainer': value.explainer,
		'autoBuy': value.autoBuy,
	};
}
