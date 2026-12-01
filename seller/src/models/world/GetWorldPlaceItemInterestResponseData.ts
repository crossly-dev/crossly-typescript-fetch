export interface GetWorldPlaceItemInterestResponseData {
	viewersToday: number;
}
export function GetWorldPlaceItemInterestResponseDataFromJSON(json: any): GetWorldPlaceItemInterestResponseData {
	return GetWorldPlaceItemInterestResponseDataFromJSONTyped(json, false);
}
export function GetWorldPlaceItemInterestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceItemInterestResponseData {
	if (json == null) return json;
	return {
		'viewersToday': json['viewersToday'],
	};
}
export function GetWorldPlaceItemInterestResponseDataToJSON(value?: GetWorldPlaceItemInterestResponseData | null): any {
	if (value == null) return value;
	return {
		'viewersToday': value.viewersToday,
	};
}
