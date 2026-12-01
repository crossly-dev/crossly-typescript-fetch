export interface DeleteVaultMarketAutoBuyResponse {
	explainer: string;
	autoBuy: any | null;
}
export function DeleteVaultMarketAutoBuyResponseFromJSON(json: any): DeleteVaultMarketAutoBuyResponse {
	return DeleteVaultMarketAutoBuyResponseFromJSONTyped(json, false);
}
export function DeleteVaultMarketAutoBuyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteVaultMarketAutoBuyResponse {
	if (json == null) return json;
	return {
		'explainer': json['explainer'],
		'autoBuy': json['autoBuy'],
	};
}
export function DeleteVaultMarketAutoBuyResponseToJSON(value?: DeleteVaultMarketAutoBuyResponse | null): any {
	if (value == null) return value;
	return {
		'explainer': value.explainer,
		'autoBuy': value.autoBuy,
	};
}
