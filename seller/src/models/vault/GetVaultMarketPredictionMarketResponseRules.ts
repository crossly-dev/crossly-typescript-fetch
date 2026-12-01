export interface GetVaultMarketPredictionMarketResponseRules {
	seriesCode: string;
	text: string;
	hash: string;
	version: number;
}
export function GetVaultMarketPredictionMarketResponseRulesFromJSON(json: any): GetVaultMarketPredictionMarketResponseRules {
	return GetVaultMarketPredictionMarketResponseRulesFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionMarketResponseRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMarketResponseRules {
	if (json == null) return json;
	return {
		'seriesCode': json['seriesCode'],
		'text': json['text'],
		'hash': json['hash'],
		'version': json['version'],
	};
}
export function GetVaultMarketPredictionMarketResponseRulesToJSON(value?: GetVaultMarketPredictionMarketResponseRules | null): any {
	if (value == null) return value;
	return {
		'seriesCode': value.seriesCode,
		'text': value.text,
		'hash': value.hash,
		'version': value.version,
	};
}
