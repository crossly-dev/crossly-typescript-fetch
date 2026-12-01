import { CreateDiscountSaleResponseData, CreateDiscountSaleResponseDataFromJSON, CreateDiscountSaleResponseDataToJSON } from './CreateDiscountSaleResponseData.ts';
export interface CreateDiscountSaleResponse {
	data: CreateDiscountSaleResponseData;
}
export function CreateDiscountSaleResponseFromJSON(json: any): CreateDiscountSaleResponse {
	return CreateDiscountSaleResponseFromJSONTyped(json, false);
}
export function CreateDiscountSaleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountSaleResponse {
	if (json == null) return json;
	return {
		'data': CreateDiscountSaleResponseDataFromJSON(json['data']),
	};
}
export function CreateDiscountSaleResponseToJSON(value?: CreateDiscountSaleResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDiscountSaleResponseDataToJSON(value.data),
	};
}
