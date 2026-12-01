export interface CreateToolboxAssetUseResponseDataCredits {
	assetId: string;
	versionNumber?: number | null;
	authorUserId: string;
	name: string;
	priceCents: number;
}
export function CreateToolboxAssetUseResponseDataCreditsFromJSON(json: any): CreateToolboxAssetUseResponseDataCredits {
	return CreateToolboxAssetUseResponseDataCreditsFromJSONTyped(json, false);
}
export function CreateToolboxAssetUseResponseDataCreditsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateToolboxAssetUseResponseDataCredits {
	if (json == null) return json;
	return {
		'assetId': json['assetId'],
		'versionNumber': json['versionNumber'] ?? undefined,
		'authorUserId': json['authorUserId'],
		'name': json['name'],
		'priceCents': json['priceCents'],
	};
}
export function CreateToolboxAssetUseResponseDataCreditsToJSON(value?: CreateToolboxAssetUseResponseDataCredits | null): any {
	if (value == null) return value;
	return {
		'assetId': value.assetId,
		'versionNumber': value.versionNumber,
		'authorUserId': value.authorUserId,
		'name': value.name,
		'priceCents': value.priceCents,
	};
}
