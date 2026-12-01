export interface UpdateSponsoredAdBoostResponseData {
	boosted: number;
}
export function UpdateSponsoredAdBoostResponseDataFromJSON(json: any): UpdateSponsoredAdBoostResponseData {
	return UpdateSponsoredAdBoostResponseDataFromJSONTyped(json, false);
}
export function UpdateSponsoredAdBoostResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSponsoredAdBoostResponseData {
	if (json == null) return json;
	return {
		'boosted': json['boosted'],
	};
}
export function UpdateSponsoredAdBoostResponseDataToJSON(value?: UpdateSponsoredAdBoostResponseData | null): any {
	if (value == null) return value;
	return {
		'boosted': value.boosted,
	};
}
