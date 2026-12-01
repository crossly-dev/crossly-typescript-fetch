export interface GetBuyerPreferenceResponseDataRetailers {
	host: string;
	looks: number;
}
export function GetBuyerPreferenceResponseDataRetailersFromJSON(json: any): GetBuyerPreferenceResponseDataRetailers {
	return GetBuyerPreferenceResponseDataRetailersFromJSONTyped(json, false);
}
export function GetBuyerPreferenceResponseDataRetailersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPreferenceResponseDataRetailers {
	if (json == null) return json;
	return {
		'host': json['host'],
		'looks': json['looks'],
	};
}
export function GetBuyerPreferenceResponseDataRetailersToJSON(value?: GetBuyerPreferenceResponseDataRetailers | null): any {
	if (value == null) return value;
	return {
		'host': value.host,
		'looks': value.looks,
	};
}
