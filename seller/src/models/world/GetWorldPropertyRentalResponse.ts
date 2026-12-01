import { GetWorldPropertyRentalResponseData, GetWorldPropertyRentalResponseDataFromJSON, GetWorldPropertyRentalResponseDataToJSON } from './GetWorldPropertyRentalResponseData.ts';
export interface GetWorldPropertyRentalResponse {
	data: GetWorldPropertyRentalResponseData;
}
export function GetWorldPropertyRentalResponseFromJSON(json: any): GetWorldPropertyRentalResponse {
	return GetWorldPropertyRentalResponseFromJSONTyped(json, false);
}
export function GetWorldPropertyRentalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPropertyRentalResponse {
	if (json == null) return json;
	return {
		'data': GetWorldPropertyRentalResponseDataFromJSON(json['data']),
	};
}
export function GetWorldPropertyRentalResponseToJSON(value?: GetWorldPropertyRentalResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldPropertyRentalResponseDataToJSON(value.data),
	};
}
