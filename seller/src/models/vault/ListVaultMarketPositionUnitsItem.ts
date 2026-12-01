export interface ListVaultMarketPositionUnitsItem {
	vaultItemId: string;
	title?: string | null;
	imageUrl?: string | null;
	status: string;
	storyUrl: string;
}
export function ListVaultMarketPositionUnitsItemFromJSON(json: any): ListVaultMarketPositionUnitsItem {
	return ListVaultMarketPositionUnitsItemFromJSONTyped(json, false);
}
export function ListVaultMarketPositionUnitsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPositionUnitsItem {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'status': json['status'],
		'storyUrl': json['storyUrl'],
	};
}
export function ListVaultMarketPositionUnitsItemToJSON(value?: ListVaultMarketPositionUnitsItem | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'status': value.status,
		'storyUrl': value.storyUrl,
	};
}
