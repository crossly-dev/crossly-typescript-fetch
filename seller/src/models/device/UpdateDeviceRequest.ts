export interface UpdateDeviceRequest {
	name: string;
}
export function UpdateDeviceRequestFromJSON(json: any): UpdateDeviceRequest {
	return UpdateDeviceRequestFromJSONTyped(json, false);
}
export function UpdateDeviceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeviceRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
	};
}
export function UpdateDeviceRequestToJSON(value?: UpdateDeviceRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
	};
}
