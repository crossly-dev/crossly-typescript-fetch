export interface GetSpatialSceneAttentionResponseDataItems {
	dwellMs: number;
	itemId: string;
	viewers: number;
	looks: number;
	inspects: number;
}
export function GetSpatialSceneAttentionResponseDataItemsFromJSON(json: any): GetSpatialSceneAttentionResponseDataItems {
	return GetSpatialSceneAttentionResponseDataItemsFromJSONTyped(json, false);
}
export function GetSpatialSceneAttentionResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneAttentionResponseDataItems {
	if (json == null) return json;
	return {
		'dwellMs': json['dwellMs'],
		'itemId': json['itemId'],
		'viewers': json['viewers'],
		'looks': json['looks'],
		'inspects': json['inspects'],
	};
}
export function GetSpatialSceneAttentionResponseDataItemsToJSON(value?: GetSpatialSceneAttentionResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'dwellMs': value.dwellMs,
		'itemId': value.itemId,
		'viewers': value.viewers,
		'looks': value.looks,
		'inspects': value.inspects,
	};
}
