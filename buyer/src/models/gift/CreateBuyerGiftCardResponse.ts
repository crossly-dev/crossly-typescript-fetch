import { CreateBuyerGiftCardResponseData, CreateBuyerGiftCardResponseDataFromJSON, CreateBuyerGiftCardResponseDataToJSON } from './CreateBuyerGiftCardResponseData.ts';
export interface CreateBuyerGiftCardResponse {
	data: CreateBuyerGiftCardResponseData;
}
export function CreateBuyerGiftCardResponseFromJSON(json: any): CreateBuyerGiftCardResponse {
	return CreateBuyerGiftCardResponseFromJSONTyped(json, false);
}
export function CreateBuyerGiftCardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerGiftCardResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerGiftCardResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerGiftCardResponseToJSON(value?: CreateBuyerGiftCardResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerGiftCardResponseDataToJSON(value.data),
	};
}
