import { CreateDiscountSaleEndResponseData, CreateDiscountSaleEndResponseDataFromJSON, CreateDiscountSaleEndResponseDataToJSON } from './CreateDiscountSaleEndResponseData.ts';
export interface CreateDiscountSaleEndResponse {
	data: CreateDiscountSaleEndResponseData;
}
export function CreateDiscountSaleEndResponseFromJSON(json: any): CreateDiscountSaleEndResponse {
	return CreateDiscountSaleEndResponseFromJSONTyped(json, false);
}
export function CreateDiscountSaleEndResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountSaleEndResponse {
	if (json == null) return json;
	return {
		'data': CreateDiscountSaleEndResponseDataFromJSON(json['data']),
	};
}
export function CreateDiscountSaleEndResponseToJSON(value?: CreateDiscountSaleEndResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDiscountSaleEndResponseDataToJSON(value.data),
	};
}
