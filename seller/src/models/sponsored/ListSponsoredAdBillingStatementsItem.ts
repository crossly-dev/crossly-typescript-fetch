export interface ListSponsoredAdBillingStatementsItem {
	month: string;
}
export function ListSponsoredAdBillingStatementsItemFromJSON(json: any): ListSponsoredAdBillingStatementsItem {
	return ListSponsoredAdBillingStatementsItemFromJSONTyped(json, false);
}
export function ListSponsoredAdBillingStatementsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSponsoredAdBillingStatementsItem {
	if (json == null) return json;
	return {
		'month': json['month'],
	};
}
export function ListSponsoredAdBillingStatementsItemToJSON(value?: ListSponsoredAdBillingStatementsItem | null): any {
	if (value == null) return value;
	return {
		'month': value.month,
	};
}
