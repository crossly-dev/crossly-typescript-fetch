export interface CreateSpatialSceneNodeRequest {
	unitKey: string;
	parentId?: string | null;
	segment?: string | null;
	label?: string | null;
	sort?: number;
}
export function CreateSpatialSceneNodeRequestFromJSON(json: any): CreateSpatialSceneNodeRequest {
	return CreateSpatialSceneNodeRequestFromJSONTyped(json, false);
}
export function CreateSpatialSceneNodeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneNodeRequest {
	if (json == null) return json;
	return {
		'unitKey': json['unitKey'],
		'parentId': json['parentId'] ?? undefined,
		'segment': json['segment'] ?? undefined,
		'label': json['label'] ?? undefined,
		'sort': json['sort'] ?? undefined,
	};
}
export function CreateSpatialSceneNodeRequestToJSON(value?: CreateSpatialSceneNodeRequest | null): any {
	if (value == null) return value;
	return {
		'unitKey': value.unitKey,
		'parentId': value.parentId,
		'segment': value.segment,
		'label': value.label,
		'sort': value.sort,
	};
}
