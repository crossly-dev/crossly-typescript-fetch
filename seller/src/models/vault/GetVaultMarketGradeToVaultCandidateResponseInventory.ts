export interface GetVaultMarketGradeToVaultCandidateResponseInventory {
	id: string;
	title?: string | null;
	imageUrl?: string | null;
	variantId: string;
}
export function GetVaultMarketGradeToVaultCandidateResponseInventoryFromJSON(json: any): GetVaultMarketGradeToVaultCandidateResponseInventory {
	return GetVaultMarketGradeToVaultCandidateResponseInventoryFromJSONTyped(json, false);
}
export function GetVaultMarketGradeToVaultCandidateResponseInventoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradeToVaultCandidateResponseInventory {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'variantId': json['variantId'],
	};
}
export function GetVaultMarketGradeToVaultCandidateResponseInventoryToJSON(value?: GetVaultMarketGradeToVaultCandidateResponseInventory | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'variantId': value.variantId,
	};
}
