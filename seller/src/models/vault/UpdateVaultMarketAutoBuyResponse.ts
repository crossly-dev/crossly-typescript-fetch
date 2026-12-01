export interface UpdateVaultMarketAutoBuyResponse {
	explainer: string;
	autoBuy: any | null;
}
export function UpdateVaultMarketAutoBuyResponseFromJSON(json: any): UpdateVaultMarketAutoBuyResponse {
	return UpdateVaultMarketAutoBuyResponseFromJSONTyped(json, false);
}
export function UpdateVaultMarketAutoBuyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketAutoBuyResponse {
	if (json == null) return json;
	return {
		'explainer': json['explainer'],
		'autoBuy': json['autoBuy'],
	};
}
export function UpdateVaultMarketAutoBuyResponseToJSON(value?: UpdateVaultMarketAutoBuyResponse | null): any {
	if (value == null) return value;
	return {
		'explainer': value.explainer,
		'autoBuy': value.autoBuy,
	};
}
