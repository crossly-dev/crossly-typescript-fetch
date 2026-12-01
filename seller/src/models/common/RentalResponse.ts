import { RentalResponseData, RentalResponseDataFromJSON, RentalResponseDataToJSON } from './RentalResponseData.ts';
export interface RentalResponse {
	data: RentalResponseData;
}
export function RentalResponseFromJSON(json: any): RentalResponse {
	return RentalResponseFromJSONTyped(json, false);
}
export function RentalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): RentalResponse {
	if (json == null) return json;
	return {
		'data': RentalResponseDataFromJSON(json['data']),
	};
}
export function RentalResponseToJSON(value?: RentalResponse | null): any {
	if (value == null) return value;
	return {
		'data': RentalResponseDataToJSON(value.data),
	};
}
