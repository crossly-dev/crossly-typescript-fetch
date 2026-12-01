export interface CreateVaultMarketAutoBuyPauseResponse {
	explainer: string;
	autoBuy: any | null;
}
export function CreateVaultMarketAutoBuyPauseResponseFromJSON(json: any): CreateVaultMarketAutoBuyPauseResponse {
	return CreateVaultMarketAutoBuyPauseResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketAutoBuyPauseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAutoBuyPauseResponse {
	if (json == null) return json;
	return {
		'explainer': json['explainer'],
		'autoBuy': json['autoBuy'],
	};
}
export function CreateVaultMarketAutoBuyPauseResponseToJSON(value?: CreateVaultMarketAutoBuyPauseResponse | null): any {
	if (value == null) return value;
	return {
		'explainer': value.explainer,
		'autoBuy': value.autoBuy,
	};
}
