import { CreateBuyerBreakSpotHoldResponseData, CreateBuyerBreakSpotHoldResponseDataFromJSON, CreateBuyerBreakSpotHoldResponseDataToJSON } from './CreateBuyerBreakSpotHoldResponseData.ts';
export interface CreateBuyerBreakSpotHoldResponse {
	data: CreateBuyerBreakSpotHoldResponseData;
}
export function CreateBuyerBreakSpotHoldResponseFromJSON(json: any): CreateBuyerBreakSpotHoldResponse {
	return CreateBuyerBreakSpotHoldResponseFromJSONTyped(json, false);
}
export function CreateBuyerBreakSpotHoldResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerBreakSpotHoldResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerBreakSpotHoldResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerBreakSpotHoldResponseToJSON(value?: CreateBuyerBreakSpotHoldResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerBreakSpotHoldResponseDataToJSON(value.data),
	};
}
