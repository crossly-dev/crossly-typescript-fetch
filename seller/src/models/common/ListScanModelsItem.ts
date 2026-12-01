export interface ListScanModelsItem {
	variantId?: string | null;
	inventoryItemId?: string | null;
	modelUrl?: string | null;
	textureUrl?: string | null;
	fidelity: string;
	longestEdgeMm?: number | null;
}
export function ListScanModelsItemFromJSON(json: any): ListScanModelsItem {
	return ListScanModelsItemFromJSONTyped(json, false);
}
export function ListScanModelsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListScanModelsItem {
	if (json == null) return json;
	return {
		'variantId': json['variantId'] ?? undefined,
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'modelUrl': json['modelUrl'] ?? undefined,
		'textureUrl': json['textureUrl'] ?? undefined,
		'fidelity': json['fidelity'],
		'longestEdgeMm': json['longestEdgeMm'] ?? undefined,
	};
}
export function ListScanModelsItemToJSON(value?: ListScanModelsItem | null): any {
	if (value == null) return value;
	return {
		'variantId': value.variantId,
		'inventoryItemId': value.inventoryItemId,
		'modelUrl': value.modelUrl,
		'textureUrl': value.textureUrl,
		'fidelity': value.fidelity,
		'longestEdgeMm': value.longestEdgeMm,
	};
}
