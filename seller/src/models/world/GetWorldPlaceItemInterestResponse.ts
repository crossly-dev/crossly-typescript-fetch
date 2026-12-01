import { GetWorldPlaceItemInterestResponseData, GetWorldPlaceItemInterestResponseDataFromJSON, GetWorldPlaceItemInterestResponseDataToJSON } from './GetWorldPlaceItemInterestResponseData.ts';
export interface GetWorldPlaceItemInterestResponse {
	data: GetWorldPlaceItemInterestResponseData;
}
export function GetWorldPlaceItemInterestResponseFromJSON(json: any): GetWorldPlaceItemInterestResponse {
	return GetWorldPlaceItemInterestResponseFromJSONTyped(json, false);
}
export function GetWorldPlaceItemInterestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceItemInterestResponse {
	if (json == null) return json;
	return {
		'data': GetWorldPlaceItemInterestResponseDataFromJSON(json['data']),
	};
}
export function GetWorldPlaceItemInterestResponseToJSON(value?: GetWorldPlaceItemInterestResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldPlaceItemInterestResponseDataToJSON(value.data),
	};
}
