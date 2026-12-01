export interface GetVaultMarketVaultSuggestionItemResponseSuggestionParts {
	tier: number;
	exitVsList: number;
	spread: number;
	daysListed: number;
}
export function GetVaultMarketVaultSuggestionItemResponseSuggestionPartsFromJSON(json: any): GetVaultMarketVaultSuggestionItemResponseSuggestionParts {
	return GetVaultMarketVaultSuggestionItemResponseSuggestionPartsFromJSONTyped(json, false);
}
export function GetVaultMarketVaultSuggestionItemResponseSuggestionPartsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketVaultSuggestionItemResponseSuggestionParts {
	if (json == null) return json;
	return {
		'tier': json['tier'],
		'exitVsList': json['exitVsList'],
		'spread': json['spread'],
		'daysListed': json['daysListed'],
	};
}
export function GetVaultMarketVaultSuggestionItemResponseSuggestionPartsToJSON(value?: GetVaultMarketVaultSuggestionItemResponseSuggestionParts | null): any {
	if (value == null) return value;
	return {
		'tier': value.tier,
		'exitVsList': value.exitVsList,
		'spread': value.spread,
		'daysListed': value.daysListed,
	};
}
