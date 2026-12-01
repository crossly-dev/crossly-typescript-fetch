/** Only the count. `capitalCents` is the seller's spend and never leaves. */
export interface GetSpatialPublicResponseDataStats {
	itemCount: number;
}
export function GetSpatialPublicResponseDataStatsFromJSON(json: any): GetSpatialPublicResponseDataStats {
	return GetSpatialPublicResponseDataStatsFromJSONTyped(json, false);
}
export function GetSpatialPublicResponseDataStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponseDataStats {
	if (json == null) return json;
	return {
		'itemCount': json['itemCount'],
	};
}
export function GetSpatialPublicResponseDataStatsToJSON(value?: GetSpatialPublicResponseDataStats | null): any {
	if (value == null) return value;
	return {
		'itemCount': value.itemCount,
	};
}
