export interface GetBookResponseDataSalesTaxCrosslyNotCollected {
	href: string;
}
export function GetBookResponseDataSalesTaxCrosslyNotCollectedFromJSON(json: any): GetBookResponseDataSalesTaxCrosslyNotCollected {
	return GetBookResponseDataSalesTaxCrosslyNotCollectedFromJSONTyped(json, false);
}
export function GetBookResponseDataSalesTaxCrosslyNotCollectedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataSalesTaxCrosslyNotCollected {
	if (json == null) return json;
	return {
		'href': json['href'],
	};
}
export function GetBookResponseDataSalesTaxCrosslyNotCollectedToJSON(value?: GetBookResponseDataSalesTaxCrosslyNotCollected | null): any {
	if (value == null) return value;
	return {
		'href': value.href,
	};
}
