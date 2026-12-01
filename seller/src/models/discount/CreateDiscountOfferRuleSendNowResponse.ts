import { CreateDiscountOfferRuleSendNowResponseData, CreateDiscountOfferRuleSendNowResponseDataFromJSON, CreateDiscountOfferRuleSendNowResponseDataToJSON } from './CreateDiscountOfferRuleSendNowResponseData.ts';
export interface CreateDiscountOfferRuleSendNowResponse {
	data: CreateDiscountOfferRuleSendNowResponseData;
}
export function CreateDiscountOfferRuleSendNowResponseFromJSON(json: any): CreateDiscountOfferRuleSendNowResponse {
	return CreateDiscountOfferRuleSendNowResponseFromJSONTyped(json, false);
}
export function CreateDiscountOfferRuleSendNowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountOfferRuleSendNowResponse {
	if (json == null) return json;
	return {
		'data': CreateDiscountOfferRuleSendNowResponseDataFromJSON(json['data']),
	};
}
export function CreateDiscountOfferRuleSendNowResponseToJSON(value?: CreateDiscountOfferRuleSendNowResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDiscountOfferRuleSendNowResponseDataToJSON(value.data),
	};
}
