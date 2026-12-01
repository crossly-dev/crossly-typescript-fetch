import { BuyerRentalResponseData, BuyerRentalResponseDataFromJSON, BuyerRentalResponseDataToJSON } from './BuyerRentalResponseData.ts';
export interface BuyerRentalResponse {
	data: BuyerRentalResponseData;
}
export function BuyerRentalResponseFromJSON(json: any): BuyerRentalResponse {
	return BuyerRentalResponseFromJSONTyped(json, false);
}
export function BuyerRentalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerRentalResponse {
	if (json == null) return json;
	return {
		'data': BuyerRentalResponseDataFromJSON(json['data']),
	};
}
export function BuyerRentalResponseToJSON(value?: BuyerRentalResponse | null): any {
	if (value == null) return value;
	return {
		'data': BuyerRentalResponseDataToJSON(value.data),
	};
}
