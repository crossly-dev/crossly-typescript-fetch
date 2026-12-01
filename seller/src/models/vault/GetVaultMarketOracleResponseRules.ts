export interface GetVaultMarketOracleResponseRules {
	minCoverageBps: number;
	minKeys: number;
	maxStaleSec: number;
	maxConfBps: number;
}
export function GetVaultMarketOracleResponseRulesFromJSON(json: any): GetVaultMarketOracleResponseRules {
	return GetVaultMarketOracleResponseRulesFromJSONTyped(json, false);
}
export function GetVaultMarketOracleResponseRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOracleResponseRules {
	if (json == null) return json;
	return {
		'minCoverageBps': json['minCoverageBps'],
		'minKeys': json['minKeys'],
		'maxStaleSec': json['maxStaleSec'],
		'maxConfBps': json['maxConfBps'],
	};
}
export function GetVaultMarketOracleResponseRulesToJSON(value?: GetVaultMarketOracleResponseRules | null): any {
	if (value == null) return value;
	return {
		'minCoverageBps': value.minCoverageBps,
		'minKeys': value.minKeys,
		'maxStaleSec': value.maxStaleSec,
		'maxConfBps': value.maxConfBps,
	};
}
