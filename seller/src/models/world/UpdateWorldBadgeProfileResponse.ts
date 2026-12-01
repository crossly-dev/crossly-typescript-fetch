import { UpdateWorldBadgeProfileResponseData, UpdateWorldBadgeProfileResponseDataFromJSON, UpdateWorldBadgeProfileResponseDataToJSON } from './UpdateWorldBadgeProfileResponseData.ts';
export interface UpdateWorldBadgeProfileResponse {
	data: UpdateWorldBadgeProfileResponseData;
}
export function UpdateWorldBadgeProfileResponseFromJSON(json: any): UpdateWorldBadgeProfileResponse {
	return UpdateWorldBadgeProfileResponseFromJSONTyped(json, false);
}
export function UpdateWorldBadgeProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldBadgeProfileResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldBadgeProfileResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldBadgeProfileResponseToJSON(value?: UpdateWorldBadgeProfileResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldBadgeProfileResponseDataToJSON(value.data),
	};
}
