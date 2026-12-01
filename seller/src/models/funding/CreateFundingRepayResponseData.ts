import { ListFundingRepaymentsItem, ListFundingRepaymentsItemFromJSON, ListFundingRepaymentsItemToJSON } from './ListFundingRepaymentsItem.ts';
export interface CreateFundingRepayResponseData {
	repayment: ListFundingRepaymentsItem;
	clientSecret?: string | null;
	paymentIntentId: string;
	checkoutUrl: any | null;
}
export function CreateFundingRepayResponseDataFromJSON(json: any): CreateFundingRepayResponseData {
	return CreateFundingRepayResponseDataFromJSONTyped(json, false);
}
export function CreateFundingRepayResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingRepayResponseData {
	if (json == null) return json;
	return {
		'repayment': ListFundingRepaymentsItemFromJSON(json['repayment']),
		'clientSecret': json['clientSecret'] ?? undefined,
		'paymentIntentId': json['paymentIntentId'],
		'checkoutUrl': json['checkoutUrl'],
	};
}
export function CreateFundingRepayResponseDataToJSON(value?: CreateFundingRepayResponseData | null): any {
	if (value == null) return value;
	return {
		'repayment': ListFundingRepaymentsItemToJSON(value.repayment),
		'clientSecret': value.clientSecret,
		'paymentIntentId': value.paymentIntentId,
		'checkoutUrl': value.checkoutUrl,
	};
}
