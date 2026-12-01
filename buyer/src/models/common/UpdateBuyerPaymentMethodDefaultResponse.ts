import { UpdateBuyerPaymentMethodDefaultResponseData, UpdateBuyerPaymentMethodDefaultResponseDataFromJSON, UpdateBuyerPaymentMethodDefaultResponseDataToJSON } from './UpdateBuyerPaymentMethodDefaultResponseData.ts';
export interface UpdateBuyerPaymentMethodDefaultResponse {
	data: UpdateBuyerPaymentMethodDefaultResponseData;
}
export function UpdateBuyerPaymentMethodDefaultResponseFromJSON(json: any): UpdateBuyerPaymentMethodDefaultResponse {
	return UpdateBuyerPaymentMethodDefaultResponseFromJSONTyped(json, false);
}
export function UpdateBuyerPaymentMethodDefaultResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerPaymentMethodDefaultResponse {
	if (json == null) return json;
	return {
		'data': UpdateBuyerPaymentMethodDefaultResponseDataFromJSON(json['data']),
	};
}
export function UpdateBuyerPaymentMethodDefaultResponseToJSON(value?: UpdateBuyerPaymentMethodDefaultResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateBuyerPaymentMethodDefaultResponseDataToJSON(value.data),
	};
}
