import { CreateBuyerGiftCardRedeemResponseData, CreateBuyerGiftCardRedeemResponseDataFromJSON, CreateBuyerGiftCardRedeemResponseDataToJSON } from './CreateBuyerGiftCardRedeemResponseData.ts';
export interface CreateBuyerGiftCardRedeemResponse {
	data: CreateBuyerGiftCardRedeemResponseData;
}
export function CreateBuyerGiftCardRedeemResponseFromJSON(json: any): CreateBuyerGiftCardRedeemResponse {
	return CreateBuyerGiftCardRedeemResponseFromJSONTyped(json, false);
}
export function CreateBuyerGiftCardRedeemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerGiftCardRedeemResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerGiftCardRedeemResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerGiftCardRedeemResponseToJSON(value?: CreateBuyerGiftCardRedeemResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerGiftCardRedeemResponseDataToJSON(value.data),
	};
}
