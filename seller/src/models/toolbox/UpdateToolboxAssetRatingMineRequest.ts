export interface UpdateToolboxAssetRatingMineRequest {
	stars: number;
	body?: string;
}
export function UpdateToolboxAssetRatingMineRequestFromJSON(json: any): UpdateToolboxAssetRatingMineRequest {
	return UpdateToolboxAssetRatingMineRequestFromJSONTyped(json, false);
}
export function UpdateToolboxAssetRatingMineRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateToolboxAssetRatingMineRequest {
	if (json == null) return json;
	return {
		'stars': json['stars'],
		'body': json['body'] ?? undefined,
	};
}
export function UpdateToolboxAssetRatingMineRequestToJSON(value?: UpdateToolboxAssetRatingMineRequest | null): any {
	if (value == null) return value;
	return {
		'stars': value.stars,
		'body': value.body,
	};
}
