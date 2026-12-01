export interface CreateToolboxAssetRequestPayload {
	nodes: Array<any>;
}
export function CreateToolboxAssetRequestPayloadFromJSON(json: any): CreateToolboxAssetRequestPayload {
	return CreateToolboxAssetRequestPayloadFromJSONTyped(json, false);
}
export function CreateToolboxAssetRequestPayloadFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateToolboxAssetRequestPayload {
	if (json == null) return json;
	return {
		'nodes': json['nodes'],
	};
}
export function CreateToolboxAssetRequestPayloadToJSON(value?: CreateToolboxAssetRequestPayload | null): any {
	if (value == null) return value;
	return {
		'nodes': value.nodes,
	};
}
