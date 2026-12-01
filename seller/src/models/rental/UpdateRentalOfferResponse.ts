import { UpdateRentalOfferResponseData, UpdateRentalOfferResponseDataFromJSON, UpdateRentalOfferResponseDataToJSON } from './UpdateRentalOfferResponseData.ts';
export interface UpdateRentalOfferResponse {
	data: UpdateRentalOfferResponseData;
}
export function UpdateRentalOfferResponseFromJSON(json: any): UpdateRentalOfferResponse {
	return UpdateRentalOfferResponseFromJSONTyped(json, false);
}
export function UpdateRentalOfferResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateRentalOfferResponse {
	if (json == null) return json;
	return {
		'data': UpdateRentalOfferResponseDataFromJSON(json['data']),
	};
}
export function UpdateRentalOfferResponseToJSON(value?: UpdateRentalOfferResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateRentalOfferResponseDataToJSON(value.data),
	};
}
