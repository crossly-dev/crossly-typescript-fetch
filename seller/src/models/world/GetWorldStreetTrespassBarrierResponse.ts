import { GetWorldStreetTrespassBarrierResponseData, GetWorldStreetTrespassBarrierResponseDataFromJSON, GetWorldStreetTrespassBarrierResponseDataToJSON } from './GetWorldStreetTrespassBarrierResponseData.ts';
export interface GetWorldStreetTrespassBarrierResponse {
	data: GetWorldStreetTrespassBarrierResponseData;
}
export function GetWorldStreetTrespassBarrierResponseFromJSON(json: any): GetWorldStreetTrespassBarrierResponse {
	return GetWorldStreetTrespassBarrierResponseFromJSONTyped(json, false);
}
export function GetWorldStreetTrespassBarrierResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetTrespassBarrierResponse {
	if (json == null) return json;
	return {
		'data': GetWorldStreetTrespassBarrierResponseDataFromJSON(json['data']),
	};
}
export function GetWorldStreetTrespassBarrierResponseToJSON(value?: GetWorldStreetTrespassBarrierResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldStreetTrespassBarrierResponseDataToJSON(value.data),
	};
}
