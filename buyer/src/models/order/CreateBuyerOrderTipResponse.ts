import { CreateBuyerOrderTipResponseData, CreateBuyerOrderTipResponseDataFromJSON, CreateBuyerOrderTipResponseDataToJSON } from './CreateBuyerOrderTipResponseData.ts';
export interface CreateBuyerOrderTipResponse {
	data: CreateBuyerOrderTipResponseData;
}
export function CreateBuyerOrderTipResponseFromJSON(json: any): CreateBuyerOrderTipResponse {
	return CreateBuyerOrderTipResponseFromJSONTyped(json, false);
}
export function CreateBuyerOrderTipResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOrderTipResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerOrderTipResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerOrderTipResponseToJSON(value?: CreateBuyerOrderTipResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerOrderTipResponseDataToJSON(value.data),
	};
}
