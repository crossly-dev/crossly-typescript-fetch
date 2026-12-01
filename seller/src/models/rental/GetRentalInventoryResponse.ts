import { GetRentalInventoryResponseData, GetRentalInventoryResponseDataFromJSON, GetRentalInventoryResponseDataToJSON } from './GetRentalInventoryResponseData.ts';
export interface GetRentalInventoryResponse {
	data: GetRentalInventoryResponseData;
}
export function GetRentalInventoryResponseFromJSON(json: any): GetRentalInventoryResponse {
	return GetRentalInventoryResponseFromJSONTyped(json, false);
}
export function GetRentalInventoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalInventoryResponse {
	if (json == null) return json;
	return {
		'data': GetRentalInventoryResponseDataFromJSON(json['data']),
	};
}
export function GetRentalInventoryResponseToJSON(value?: GetRentalInventoryResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetRentalInventoryResponseDataToJSON(value.data),
	};
}
