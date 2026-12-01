import { GetWorldStreetFundResponseData, GetWorldStreetFundResponseDataFromJSON, GetWorldStreetFundResponseDataToJSON } from './GetWorldStreetFundResponseData.ts';
export interface GetWorldStreetFundResponse {
	data: GetWorldStreetFundResponseData;
}
export function GetWorldStreetFundResponseFromJSON(json: any): GetWorldStreetFundResponse {
	return GetWorldStreetFundResponseFromJSONTyped(json, false);
}
export function GetWorldStreetFundResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetFundResponse {
	if (json == null) return json;
	return {
		'data': GetWorldStreetFundResponseDataFromJSON(json['data']),
	};
}
export function GetWorldStreetFundResponseToJSON(value?: GetWorldStreetFundResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldStreetFundResponseDataToJSON(value.data),
	};
}
