export interface SpatialStreetAdmissionResponseData {
	withdrawn?: boolean;
	decided?: string;
	address?: string;
}
export function SpatialStreetAdmissionResponseDataFromJSON(json: any): SpatialStreetAdmissionResponseData {
	return SpatialStreetAdmissionResponseDataFromJSONTyped(json, false);
}
export function SpatialStreetAdmissionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): SpatialStreetAdmissionResponseData {
	if (json == null) return json;
	return {
		'withdrawn': json['withdrawn'] ?? undefined,
		'decided': json['decided'] ?? undefined,
		'address': json['address'] ?? undefined,
	};
}
export function SpatialStreetAdmissionResponseDataToJSON(value?: SpatialStreetAdmissionResponseData | null): any {
	if (value == null) return value;
	return {
		'withdrawn': value.withdrawn,
		'decided': value.decided,
		'address': value.address,
	};
}
