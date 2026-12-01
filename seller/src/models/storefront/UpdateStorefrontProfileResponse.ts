import { UpdateStorefrontProfileResponseData, UpdateStorefrontProfileResponseDataFromJSON, UpdateStorefrontProfileResponseDataToJSON } from './UpdateStorefrontProfileResponseData.ts';
export interface UpdateStorefrontProfileResponse {
	data: UpdateStorefrontProfileResponseData;
}
export function UpdateStorefrontProfileResponseFromJSON(json: any): UpdateStorefrontProfileResponse {
	return UpdateStorefrontProfileResponseFromJSONTyped(json, false);
}
export function UpdateStorefrontProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontProfileResponse {
	if (json == null) return json;
	return {
		'data': UpdateStorefrontProfileResponseDataFromJSON(json['data']),
	};
}
export function UpdateStorefrontProfileResponseToJSON(value?: UpdateStorefrontProfileResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateStorefrontProfileResponseDataToJSON(value.data),
	};
}
