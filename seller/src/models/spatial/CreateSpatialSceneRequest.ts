export interface CreateSpatialSceneRequest {
	kind: CreateSpatialSceneRequestKindEnum;
	name: string;
	categorySlug?: string | null;
}
export enum CreateSpatialSceneRequestKindEnum {
	Collection = 'collection',
	Warehouse = 'warehouse'
}
export function CreateSpatialSceneRequestFromJSON(json: any): CreateSpatialSceneRequest {
	return CreateSpatialSceneRequestFromJSONTyped(json, false);
}
export function CreateSpatialSceneRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneRequest {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'name': json['name'],
		'categorySlug': json['categorySlug'] ?? undefined,
	};
}
export function CreateSpatialSceneRequestToJSON(value?: CreateSpatialSceneRequest | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'name': value.name,
		'categorySlug': value.categorySlug,
	};
}
