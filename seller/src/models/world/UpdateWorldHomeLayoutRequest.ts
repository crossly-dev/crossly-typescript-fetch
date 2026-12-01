export interface UpdateWorldHomeLayoutRequest {
	layout: Array<any>;
}
export function UpdateWorldHomeLayoutRequestFromJSON(json: any): UpdateWorldHomeLayoutRequest {
	return UpdateWorldHomeLayoutRequestFromJSONTyped(json, false);
}
export function UpdateWorldHomeLayoutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldHomeLayoutRequest {
	if (json == null) return json;
	return {
		'layout': json['layout'],
	};
}
export function UpdateWorldHomeLayoutRequestToJSON(value?: UpdateWorldHomeLayoutRequest | null): any {
	if (value == null) return value;
	return {
		'layout': value.layout,
	};
}
