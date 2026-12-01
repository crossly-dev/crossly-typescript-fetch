import { UpdateWorldEmoteWheelResponseDataWheelItem, UpdateWorldEmoteWheelResponseDataWheelItemFromJSON, UpdateWorldEmoteWheelResponseDataWheelItemToJSON } from './UpdateWorldEmoteWheelResponseDataWheelItem.ts';
export interface UpdateWorldEmoteWheelResponseData {
	wheel: Array<UpdateWorldEmoteWheelResponseDataWheelItem>;
}
export function UpdateWorldEmoteWheelResponseDataFromJSON(json: any): UpdateWorldEmoteWheelResponseData {
	return UpdateWorldEmoteWheelResponseDataFromJSONTyped(json, false);
}
export function UpdateWorldEmoteWheelResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldEmoteWheelResponseData {
	if (json == null) return json;
	return {
		'wheel': ((json['wheel'] as Array<any>).map(UpdateWorldEmoteWheelResponseDataWheelItemFromJSON)),
	};
}
export function UpdateWorldEmoteWheelResponseDataToJSON(value?: UpdateWorldEmoteWheelResponseData | null): any {
	if (value == null) return value;
	return {
		'wheel': ((value.wheel as Array<any>).map(UpdateWorldEmoteWheelResponseDataWheelItemToJSON)),
	};
}
