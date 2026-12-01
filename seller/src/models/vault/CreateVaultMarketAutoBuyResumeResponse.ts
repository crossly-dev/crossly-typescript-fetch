export interface CreateVaultMarketAutoBuyResumeResponse {
	explainer: string;
	autoBuy: any | null;
}
export function CreateVaultMarketAutoBuyResumeResponseFromJSON(json: any): CreateVaultMarketAutoBuyResumeResponse {
	return CreateVaultMarketAutoBuyResumeResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketAutoBuyResumeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAutoBuyResumeResponse {
	if (json == null) return json;
	return {
		'explainer': json['explainer'],
		'autoBuy': json['autoBuy'],
	};
}
export function CreateVaultMarketAutoBuyResumeResponseToJSON(value?: CreateVaultMarketAutoBuyResumeResponse | null): any {
	if (value == null) return value;
	return {
		'explainer': value.explainer,
		'autoBuy': value.autoBuy,
	};
}
