import { BuyerHomeResponseData, BuyerHomeResponseDataFromJSON, BuyerHomeResponseDataToJSON } from './BuyerHomeResponseData.ts';
export interface BuyerHomeResponse {
	data: BuyerHomeResponseData;
}
export function BuyerHomeResponseFromJSON(json: any): BuyerHomeResponse {
	return BuyerHomeResponseFromJSONTyped(json, false);
}
export function BuyerHomeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponse {
	if (json == null) return json;
	return {
		'data': BuyerHomeResponseDataFromJSON(json['data']),
	};
}
export function BuyerHomeResponseToJSON(value?: BuyerHomeResponse | null): any {
	if (value == null) return value;
	return {
		'data': BuyerHomeResponseDataToJSON(value.data),
	};
}
