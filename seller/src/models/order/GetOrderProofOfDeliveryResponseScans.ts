export interface GetOrderProofOfDeliveryResponseScans {
	status: string;
	detail?: string | null;
	date?: string | null;
	location?: string | null;
}
export function GetOrderProofOfDeliveryResponseScansFromJSON(json: any): GetOrderProofOfDeliveryResponseScans {
	return GetOrderProofOfDeliveryResponseScansFromJSONTyped(json, false);
}
export function GetOrderProofOfDeliveryResponseScansFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderProofOfDeliveryResponseScans {
	if (json == null) return json;
	return {
		'status': json['status'],
		'detail': json['detail'] ?? undefined,
		'date': json['date'] ?? undefined,
		'location': json['location'] ?? undefined,
	};
}
export function GetOrderProofOfDeliveryResponseScansToJSON(value?: GetOrderProofOfDeliveryResponseScans | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'detail': value.detail,
		'date': value.date,
		'location': value.location,
	};
}
