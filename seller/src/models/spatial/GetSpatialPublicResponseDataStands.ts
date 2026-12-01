export interface GetSpatialPublicResponseDataStands {
	tableIndex: number;
	handle: string;
	profile?: string | null;
}
export function GetSpatialPublicResponseDataStandsFromJSON(json: any): GetSpatialPublicResponseDataStands {
	return GetSpatialPublicResponseDataStandsFromJSONTyped(json, false);
}
export function GetSpatialPublicResponseDataStandsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponseDataStands {
	if (json == null) return json;
	return {
		'tableIndex': json['tableIndex'],
		'handle': json['handle'],
		'profile': json['profile'] ?? undefined,
	};
}
export function GetSpatialPublicResponseDataStandsToJSON(value?: GetSpatialPublicResponseDataStands | null): any {
	if (value == null) return value;
	return {
		'tableIndex': value.tableIndex,
		'handle': value.handle,
		'profile': value.profile,
	};
}
