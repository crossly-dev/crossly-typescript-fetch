import { CreateDiscountCodeGenerateResponseData, CreateDiscountCodeGenerateResponseDataFromJSON, CreateDiscountCodeGenerateResponseDataToJSON } from './CreateDiscountCodeGenerateResponseData.ts';
export interface CreateDiscountCodeGenerateResponse {
	data: CreateDiscountCodeGenerateResponseData;
}
export function CreateDiscountCodeGenerateResponseFromJSON(json: any): CreateDiscountCodeGenerateResponse {
	return CreateDiscountCodeGenerateResponseFromJSONTyped(json, false);
}
export function CreateDiscountCodeGenerateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeGenerateResponse {
	if (json == null) return json;
	return {
		'data': CreateDiscountCodeGenerateResponseDataFromJSON(json['data']),
	};
}
export function CreateDiscountCodeGenerateResponseToJSON(value?: CreateDiscountCodeGenerateResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDiscountCodeGenerateResponseDataToJSON(value.data),
	};
}
