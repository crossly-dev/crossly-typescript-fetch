export interface GetBuyerVaultMarketPredictionMarketResponseRules {
	seriesCode: string;
	text: string;
	hash: string;
	version: number;
}
export function GetBuyerVaultMarketPredictionMarketResponseRulesFromJSON(json: any): GetBuyerVaultMarketPredictionMarketResponseRules {
	return GetBuyerVaultMarketPredictionMarketResponseRulesFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketPredictionMarketResponseRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionMarketResponseRules {
	if (json == null) return json;
	return {
		'seriesCode': json['seriesCode'],
		'text': json['text'],
		'hash': json['hash'],
		'version': json['version'],
	};
}
export function GetBuyerVaultMarketPredictionMarketResponseRulesToJSON(value?: GetBuyerVaultMarketPredictionMarketResponseRules | null): any {
	if (value == null) return value;
	return {
		'seriesCode': value.seriesCode,
		'text': value.text,
		'hash': value.hash,
		'version': value.version,
	};
}
