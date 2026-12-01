import { GetRentalCalendarResponseData, GetRentalCalendarResponseDataFromJSON, GetRentalCalendarResponseDataToJSON } from './GetRentalCalendarResponseData.ts';
export interface GetRentalCalendarResponse {
	data: GetRentalCalendarResponseData;
}
export function GetRentalCalendarResponseFromJSON(json: any): GetRentalCalendarResponse {
	return GetRentalCalendarResponseFromJSONTyped(json, false);
}
export function GetRentalCalendarResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalCalendarResponse {
	if (json == null) return json;
	return {
		'data': GetRentalCalendarResponseDataFromJSON(json['data']),
	};
}
export function GetRentalCalendarResponseToJSON(value?: GetRentalCalendarResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetRentalCalendarResponseDataToJSON(value.data),
	};
}
