export interface UpdateWorldEmoteWheelRequest {
	wheel: Array<string>;
}
export function UpdateWorldEmoteWheelRequestFromJSON(json: any): UpdateWorldEmoteWheelRequest {
	return UpdateWorldEmoteWheelRequestFromJSONTyped(json, false);
}
export function UpdateWorldEmoteWheelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldEmoteWheelRequest {
	if (json == null) return json;
	return {
		'wheel': json['wheel'],
	};
}
export function UpdateWorldEmoteWheelRequestToJSON(value?: UpdateWorldEmoteWheelRequest | null): any {
	if (value == null) return value;
	return {
		'wheel': value.wheel,
	};
}
