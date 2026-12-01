import { BuyerBoardResponseData, BuyerBoardResponseDataFromJSON, BuyerBoardResponseDataToJSON } from './BuyerBoardResponseData.ts';
export interface BuyerBoardResponse {
	data: BuyerBoardResponseData;
}
export function BuyerBoardResponseFromJSON(json: any): BuyerBoardResponse {
	return BuyerBoardResponseFromJSONTyped(json, false);
}
export function BuyerBoardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerBoardResponse {
	if (json == null) return json;
	return {
		'data': BuyerBoardResponseDataFromJSON(json['data']),
	};
}
export function BuyerBoardResponseToJSON(value?: BuyerBoardResponse | null): any {
	if (value == null) return value;
	return {
		'data': BuyerBoardResponseDataToJSON(value.data),
	};
}
