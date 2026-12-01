export interface GetSpatialStreetFoundingResponseDataCbx {
	open: boolean;
	reason?: string | null;
}
export function GetSpatialStreetFoundingResponseDataCbxFromJSON(json: any): GetSpatialStreetFoundingResponseDataCbx {
	return GetSpatialStreetFoundingResponseDataCbxFromJSONTyped(json, false);
}
export function GetSpatialStreetFoundingResponseDataCbxFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetFoundingResponseDataCbx {
	if (json == null) return json;
	return {
		'open': json['open'],
		'reason': json['reason'] ?? undefined,
	};
}
export function GetSpatialStreetFoundingResponseDataCbxToJSON(value?: GetSpatialStreetFoundingResponseDataCbx | null): any {
	if (value == null) return value;
	return {
		'open': value.open,
		'reason': value.reason,
	};
}
