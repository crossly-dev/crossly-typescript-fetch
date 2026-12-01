export interface ListBuyerVaultMarketShareAutoInvestItemTargets {
	seriesId: string;
	weightBps: number;
}
export function ListBuyerVaultMarketShareAutoInvestItemTargetsFromJSON(json: any): ListBuyerVaultMarketShareAutoInvestItemTargets {
	return ListBuyerVaultMarketShareAutoInvestItemTargetsFromJSONTyped(json, false);
}
export function ListBuyerVaultMarketShareAutoInvestItemTargetsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketShareAutoInvestItemTargets {
	if (json == null) return json;
	return {
		'seriesId': json['seriesId'],
		'weightBps': json['weightBps'],
	};
}
export function ListBuyerVaultMarketShareAutoInvestItemTargetsToJSON(value?: ListBuyerVaultMarketShareAutoInvestItemTargets | null): any {
	if (value == null) return value;
	return {
		'seriesId': value.seriesId,
		'weightBps': value.weightBps,
	};
}
