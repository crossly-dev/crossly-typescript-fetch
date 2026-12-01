import { CreateBuyerBoardResponseData, CreateBuyerBoardResponseDataFromJSON, CreateBuyerBoardResponseDataToJSON } from './CreateBuyerBoardResponseData.ts';
export interface CreateBuyerBoardResponse {
	data: CreateBuyerBoardResponseData;
}
export function CreateBuyerBoardResponseFromJSON(json: any): CreateBuyerBoardResponse {
	return CreateBuyerBoardResponseFromJSONTyped(json, false);
}
export function CreateBuyerBoardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerBoardResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerBoardResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerBoardResponseToJSON(value?: CreateBuyerBoardResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerBoardResponseDataToJSON(value.data),
	};
}
