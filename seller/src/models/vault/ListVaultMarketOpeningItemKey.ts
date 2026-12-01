export interface ListVaultMarketOpeningItemKey {
	variantId: string;
	condition: string;
	gradeKey?: string | null;
}
export function ListVaultMarketOpeningItemKeyFromJSON(json: any): ListVaultMarketOpeningItemKey {
	return ListVaultMarketOpeningItemKeyFromJSONTyped(json, false);
}
export function ListVaultMarketOpeningItemKeyFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOpeningItemKey {
	if (json == null) return json;
	return {
		'variantId': json['variantId'],
		'condition': json['condition'],
		'gradeKey': json['gradeKey'] ?? undefined,
	};
}
export function ListVaultMarketOpeningItemKeyToJSON(value?: ListVaultMarketOpeningItemKey | null): any {
	if (value == null) return value;
	return {
		'variantId': value.variantId,
		'condition': value.condition,
		'gradeKey': value.gradeKey,
	};
}
