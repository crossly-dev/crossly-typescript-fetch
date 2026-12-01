export interface UpdateToolboxAssetRequest {
	name?: string;
	description?: string;
	tags?: Array<string>;
	priceCents?: number;
	thumbnailUrl?: string | null;
}
export function UpdateToolboxAssetRequestFromJSON(json: any): UpdateToolboxAssetRequest {
	return UpdateToolboxAssetRequestFromJSONTyped(json, false);
}
export function UpdateToolboxAssetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateToolboxAssetRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'description': json['description'] ?? undefined,
		'tags': json['tags'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'thumbnailUrl': json['thumbnailUrl'] ?? undefined,
	};
}
export function UpdateToolboxAssetRequestToJSON(value?: UpdateToolboxAssetRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'description': value.description,
		'tags': value.tags,
		'priceCents': value.priceCents,
		'thumbnailUrl': value.thumbnailUrl,
	};
}
