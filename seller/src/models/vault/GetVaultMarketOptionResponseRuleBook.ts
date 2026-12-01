export interface GetVaultMarketOptionResponseRuleBook {
	version: string;
	effectiveAt: string;
	hash: string;
}
export function GetVaultMarketOptionResponseRuleBookFromJSON(json: any): GetVaultMarketOptionResponseRuleBook {
	return GetVaultMarketOptionResponseRuleBookFromJSONTyped(json, false);
}
export function GetVaultMarketOptionResponseRuleBookFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionResponseRuleBook {
	if (json == null) return json;
	return {
		'version': json['version'],
		'effectiveAt': json['effectiveAt'],
		'hash': json['hash'],
	};
}
export function GetVaultMarketOptionResponseRuleBookToJSON(value?: GetVaultMarketOptionResponseRuleBook | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
		'effectiveAt': value.effectiveAt,
		'hash': value.hash,
	};
}
