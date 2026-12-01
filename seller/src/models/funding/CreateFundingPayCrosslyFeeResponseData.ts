import { ListFundingReceiptsItem, ListFundingReceiptsItemFromJSON, ListFundingReceiptsItemToJSON } from './ListFundingReceiptsItem.ts';
export interface CreateFundingPayCrosslyFeeResponseData {
	receipt: ListFundingReceiptsItem;
	duplicate: boolean;
}
export function CreateFundingPayCrosslyFeeResponseDataFromJSON(json: any): CreateFundingPayCrosslyFeeResponseData {
	return CreateFundingPayCrosslyFeeResponseDataFromJSONTyped(json, false);
}
export function CreateFundingPayCrosslyFeeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPayCrosslyFeeResponseData {
	if (json == null) return json;
	return {
		'receipt': ListFundingReceiptsItemFromJSON(json['receipt']),
		'duplicate': json['duplicate'],
	};
}
export function CreateFundingPayCrosslyFeeResponseDataToJSON(value?: CreateFundingPayCrosslyFeeResponseData | null): any {
	if (value == null) return value;
	return {
		'receipt': ListFundingReceiptsItemToJSON(value.receipt),
		'duplicate': value.duplicate,
	};
}
