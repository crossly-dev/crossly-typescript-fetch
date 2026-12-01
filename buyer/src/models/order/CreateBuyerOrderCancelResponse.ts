import { CreateBuyerOrderCancelResponseData, CreateBuyerOrderCancelResponseDataFromJSON, CreateBuyerOrderCancelResponseDataToJSON } from './CreateBuyerOrderCancelResponseData.ts';
export interface CreateBuyerOrderCancelResponse {
	data: CreateBuyerOrderCancelResponseData;
}
export function CreateBuyerOrderCancelResponseFromJSON(json: any): CreateBuyerOrderCancelResponse {
	return CreateBuyerOrderCancelResponseFromJSONTyped(json, false);
}
export function CreateBuyerOrderCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOrderCancelResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerOrderCancelResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerOrderCancelResponseToJSON(value?: CreateBuyerOrderCancelResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerOrderCancelResponseDataToJSON(value.data),
	};
}
