export interface CreateVaultMarketMmLpResponseKey {
	variantId: string;
	condition: string;
	gradeKey?: string | null;
}
export function CreateVaultMarketMmLpResponseKeyFromJSON(json: any): CreateVaultMarketMmLpResponseKey {
	return CreateVaultMarketMmLpResponseKeyFromJSONTyped(json, false);
}
export function CreateVaultMarketMmLpResponseKeyFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketMmLpResponseKey {
	if (json == null) return json;
	return {
		'variantId': json['variantId'],
		'condition': json['condition'],
		'gradeKey': json['gradeKey'] ?? undefined,
	};
}
export function CreateVaultMarketMmLpResponseKeyToJSON(value?: CreateVaultMarketMmLpResponseKey | null): any {
	if (value == null) return value;
	return {
		'variantId': value.variantId,
		'condition': value.condition,
		'gradeKey': value.gradeKey,
	};
}
