import { UpdateWorldEmoteWheelResponseData, UpdateWorldEmoteWheelResponseDataFromJSON, UpdateWorldEmoteWheelResponseDataToJSON } from './UpdateWorldEmoteWheelResponseData.ts';
export interface UpdateWorldEmoteWheelResponse {
	data: UpdateWorldEmoteWheelResponseData;
}
export function UpdateWorldEmoteWheelResponseFromJSON(json: any): UpdateWorldEmoteWheelResponse {
	return UpdateWorldEmoteWheelResponseFromJSONTyped(json, false);
}
export function UpdateWorldEmoteWheelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldEmoteWheelResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldEmoteWheelResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldEmoteWheelResponseToJSON(value?: UpdateWorldEmoteWheelResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldEmoteWheelResponseDataToJSON(value.data),
	};
}
