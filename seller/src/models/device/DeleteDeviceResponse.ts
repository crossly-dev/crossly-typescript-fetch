import { DeleteDeviceResponseData, DeleteDeviceResponseDataFromJSON, DeleteDeviceResponseDataToJSON } from './DeleteDeviceResponseData.ts';
export interface DeleteDeviceResponse {
	data: DeleteDeviceResponseData;
}
export function DeleteDeviceResponseFromJSON(json: any): DeleteDeviceResponse {
	return DeleteDeviceResponseFromJSONTyped(json, false);
}
export function DeleteDeviceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteDeviceResponse {
	if (json == null) return json;
	return {
		'data': DeleteDeviceResponseDataFromJSON(json['data']),
	};
}
export function DeleteDeviceResponseToJSON(value?: DeleteDeviceResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteDeviceResponseDataToJSON(value.data),
	};
}
