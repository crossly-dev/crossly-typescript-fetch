export interface GetVaultMarketMmResponseRulesLpCoverageBps {
	basic: number;
	plus: number;
}
export function GetVaultMarketMmResponseRulesLpCoverageBpsFromJSON(json: any): GetVaultMarketMmResponseRulesLpCoverageBps {
	return GetVaultMarketMmResponseRulesLpCoverageBpsFromJSONTyped(json, false);
}
export function GetVaultMarketMmResponseRulesLpCoverageBpsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMmResponseRulesLpCoverageBps {
	if (json == null) return json;
	return {
		'basic': json['basic'],
		'plus': json['plus'],
	};
}
export function GetVaultMarketMmResponseRulesLpCoverageBpsToJSON(value?: GetVaultMarketMmResponseRulesLpCoverageBps | null): any {
	if (value == null) return value;
	return {
		'basic': value.basic,
		'plus': value.plus,
	};
}
