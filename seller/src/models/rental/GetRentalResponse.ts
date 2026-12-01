import { GetRentalResponseData, GetRentalResponseDataFromJSON, GetRentalResponseDataToJSON } from './GetRentalResponseData.ts';
export interface GetRentalResponse {
	data: GetRentalResponseData;
}
export function GetRentalResponseFromJSON(json: any): GetRentalResponse {
	return GetRentalResponseFromJSONTyped(json, false);
}
export function GetRentalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalResponse {
	if (json == null) return json;
	return {
		'data': GetRentalResponseDataFromJSON(json['data']),
	};
}
export function GetRentalResponseToJSON(value?: GetRentalResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetRentalResponseDataToJSON(value.data),
	};
}
