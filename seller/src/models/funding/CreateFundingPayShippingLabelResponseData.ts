import { ListFundingReceiptsItem, ListFundingReceiptsItemFromJSON, ListFundingReceiptsItemToJSON } from './ListFundingReceiptsItem.ts';
export interface CreateFundingPayShippingLabelResponseData {
	balanceAfterCents: any | null;
	receipt: ListFundingReceiptsItem;
	duplicate: boolean;
}
export function CreateFundingPayShippingLabelResponseDataFromJSON(json: any): CreateFundingPayShippingLabelResponseData {
	return CreateFundingPayShippingLabelResponseDataFromJSONTyped(json, false);
}
export function CreateFundingPayShippingLabelResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPayShippingLabelResponseData {
	if (json == null) return json;
	return {
		'balanceAfterCents': json['balanceAfterCents'],
		'receipt': ListFundingReceiptsItemFromJSON(json['receipt']),
		'duplicate': json['duplicate'],
	};
}
export function CreateFundingPayShippingLabelResponseDataToJSON(value?: CreateFundingPayShippingLabelResponseData | null): any {
	if (value == null) return value;
	return {
		'balanceAfterCents': value.balanceAfterCents,
		'receipt': ListFundingReceiptsItemToJSON(value.receipt),
		'duplicate': value.duplicate,
	};
}
