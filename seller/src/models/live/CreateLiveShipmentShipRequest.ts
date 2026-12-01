export interface CreateLiveShipmentShipRequest {
	trackingNumber: string;
	carrier?: string;
}
export function CreateLiveShipmentShipRequestFromJSON(json: any): CreateLiveShipmentShipRequest {
	return CreateLiveShipmentShipRequestFromJSONTyped(json, false);
}
export function CreateLiveShipmentShipRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveShipmentShipRequest {
	if (json == null) return json;
	return {
		'trackingNumber': json['trackingNumber'],
		'carrier': json['carrier'] ?? undefined,
	};
}
export function CreateLiveShipmentShipRequestToJSON(value?: CreateLiveShipmentShipRequest | null): any {
	if (value == null) return value;
	return {
		'trackingNumber': value.trackingNumber,
		'carrier': value.carrier,
	};
}
