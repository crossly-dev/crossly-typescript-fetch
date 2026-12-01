import { GetOrderDeliveryPhotoResponseData, GetOrderDeliveryPhotoResponseDataFromJSON, GetOrderDeliveryPhotoResponseDataToJSON } from './GetOrderDeliveryPhotoResponseData.ts';
export interface GetOrderDeliveryPhotoResponse {
	data: GetOrderDeliveryPhotoResponseData;
}
export function GetOrderDeliveryPhotoResponseFromJSON(json: any): GetOrderDeliveryPhotoResponse {
	return GetOrderDeliveryPhotoResponseFromJSONTyped(json, false);
}
export function GetOrderDeliveryPhotoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderDeliveryPhotoResponse {
	if (json == null) return json;
	return {
		'data': GetOrderDeliveryPhotoResponseDataFromJSON(json['data']),
	};
}
export function GetOrderDeliveryPhotoResponseToJSON(value?: GetOrderDeliveryPhotoResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetOrderDeliveryPhotoResponseDataToJSON(value.data),
	};
}
