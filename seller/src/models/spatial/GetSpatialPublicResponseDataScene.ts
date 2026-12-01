export interface GetSpatialPublicResponseDataScene {
	name: string;
	kind: string;
	categorySlug?: string | null;
}
export function GetSpatialPublicResponseDataSceneFromJSON(json: any): GetSpatialPublicResponseDataScene {
	return GetSpatialPublicResponseDataSceneFromJSONTyped(json, false);
}
export function GetSpatialPublicResponseDataSceneFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponseDataScene {
	if (json == null) return json;
	return {
		'name': json['name'],
		'kind': json['kind'],
		'categorySlug': json['categorySlug'] ?? undefined,
	};
}
export function GetSpatialPublicResponseDataSceneToJSON(value?: GetSpatialPublicResponseDataScene | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'kind': value.kind,
		'categorySlug': value.categorySlug,
	};
}
