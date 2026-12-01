import { CreateBuyerListingSplitResponseData, CreateBuyerListingSplitResponseDataFromJSON, CreateBuyerListingSplitResponseDataToJSON } from './CreateBuyerListingSplitResponseData.ts';
export interface CreateBuyerListingSplitResponse {
	data: CreateBuyerListingSplitResponseData;
}
export function CreateBuyerListingSplitResponseFromJSON(json: any): CreateBuyerListingSplitResponse {
	return CreateBuyerListingSplitResponseFromJSONTyped(json, false);
}
export function CreateBuyerListingSplitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerListingSplitResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerListingSplitResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerListingSplitResponseToJSON(value?: CreateBuyerListingSplitResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerListingSplitResponseDataToJSON(value.data),
	};
}
