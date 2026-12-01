import { ListPayoutCompareItem, ListPayoutCompareItemFromJSON, ListPayoutCompareItemToJSON } from './ListPayoutCompareItem.ts';
export interface GetPayoutGrossForNetResponseData {
	grossCents: number;
	estimate: ListPayoutCompareItem;
}
export function GetPayoutGrossForNetResponseDataFromJSON(json: any): GetPayoutGrossForNetResponseData {
	return GetPayoutGrossForNetResponseDataFromJSONTyped(json, false);
}
export function GetPayoutGrossForNetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutGrossForNetResponseData {
	if (json == null) return json;
	return {
		'grossCents': json['grossCents'],
		'estimate': ListPayoutCompareItemFromJSON(json['estimate']),
	};
}
export function GetPayoutGrossForNetResponseDataToJSON(value?: GetPayoutGrossForNetResponseData | null): any {
	if (value == null) return value;
	return {
		'grossCents': value.grossCents,
		'estimate': ListPayoutCompareItemToJSON(value.estimate),
	};
}
