import { CreateDiscountCodePauseAllResponseData, CreateDiscountCodePauseAllResponseDataFromJSON, CreateDiscountCodePauseAllResponseDataToJSON } from './CreateDiscountCodePauseAllResponseData.ts';
export interface CreateDiscountCodePauseAllResponse {
	data: CreateDiscountCodePauseAllResponseData;
}
export function CreateDiscountCodePauseAllResponseFromJSON(json: any): CreateDiscountCodePauseAllResponse {
	return CreateDiscountCodePauseAllResponseFromJSONTyped(json, false);
}
export function CreateDiscountCodePauseAllResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodePauseAllResponse {
	if (json == null) return json;
	return {
		'data': CreateDiscountCodePauseAllResponseDataFromJSON(json['data']),
	};
}
export function CreateDiscountCodePauseAllResponseToJSON(value?: CreateDiscountCodePauseAllResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDiscountCodePauseAllResponseDataToJSON(value.data),
	};
}
