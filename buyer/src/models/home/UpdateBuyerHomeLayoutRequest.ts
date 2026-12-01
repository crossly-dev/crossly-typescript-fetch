export interface UpdateBuyerHomeLayoutRequest {
	layout: Array<any>;
}
export function UpdateBuyerHomeLayoutRequestFromJSON(json: any): UpdateBuyerHomeLayoutRequest {
	return UpdateBuyerHomeLayoutRequestFromJSONTyped(json, false);
}
export function UpdateBuyerHomeLayoutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerHomeLayoutRequest {
	if (json == null) return json;
	return {
		'layout': json['layout'],
	};
}
export function UpdateBuyerHomeLayoutRequestToJSON(value?: UpdateBuyerHomeLayoutRequest | null): any {
	if (value == null) return value;
	return {
		'layout': value.layout,
	};
}
