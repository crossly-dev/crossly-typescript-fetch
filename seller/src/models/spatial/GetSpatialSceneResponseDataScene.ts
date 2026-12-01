export interface GetSpatialSceneResponseDataScene {
	id: string;
	kind: string;
	name: string;
	categorySlug?: string | null;
	visibility: string;
	publicSlug?: string | null;
	settings: { [key: string]: any; };
}
export function GetSpatialSceneResponseDataSceneFromJSON(json: any): GetSpatialSceneResponseDataScene {
	return GetSpatialSceneResponseDataSceneFromJSONTyped(json, false);
}
export function GetSpatialSceneResponseDataSceneFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneResponseDataScene {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'name': json['name'],
		'categorySlug': json['categorySlug'] ?? undefined,
		'visibility': json['visibility'],
		'publicSlug': json['publicSlug'] ?? undefined,
		'settings': json['settings'],
	};
}
export function GetSpatialSceneResponseDataSceneToJSON(value?: GetSpatialSceneResponseDataScene | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'name': value.name,
		'categorySlug': value.categorySlug,
		'visibility': value.visibility,
		'publicSlug': value.publicSlug,
		'settings': value.settings,
	};
}
