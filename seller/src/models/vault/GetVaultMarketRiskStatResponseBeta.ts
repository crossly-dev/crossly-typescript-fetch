export interface GetVaultMarketRiskStatResponseBeta {
	to: string;
	beta?: number | null;
	n: number;
}
export function GetVaultMarketRiskStatResponseBetaFromJSON(json: any): GetVaultMarketRiskStatResponseBeta {
	return GetVaultMarketRiskStatResponseBetaFromJSONTyped(json, false);
}
export function GetVaultMarketRiskStatResponseBetaFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskStatResponseBeta {
	if (json == null) return json;
	return {
		'to': json['to'],
		'beta': json['beta'] ?? undefined,
		'n': json['n'],
	};
}
export function GetVaultMarketRiskStatResponseBetaToJSON(value?: GetVaultMarketRiskStatResponseBeta | null): any {
	if (value == null) return value;
	return {
		'to': value.to,
		'beta': value.beta,
		'n': value.n,
	};
}
