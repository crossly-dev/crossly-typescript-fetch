export interface GetBuyerCatalogFxResponse {
	base: string;
	/** ECB publication date (YYYY-MM-DD) of the newest row, null when the table is empty. */
	asOf?: string | null;
	/** Units of currency per 1 USD, upper-case keys; USD itself is omitted. */
	rates: { [key: string]: any; };
}
export function GetBuyerCatalogFxResponseFromJSON(json: any): GetBuyerCatalogFxResponse {
	return GetBuyerCatalogFxResponseFromJSONTyped(json, false);
}
export function GetBuyerCatalogFxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogFxResponse {
	if (json == null) return json;
	return {
		'base': json['base'],
		'asOf': json['asOf'] ?? undefined,
		'rates': json['rates'],
	};
}
export function GetBuyerCatalogFxResponseToJSON(value?: GetBuyerCatalogFxResponse | null): any {
	if (value == null) return value;
	return {
		'base': value.base,
		'asOf': value.asOf,
		'rates': value.rates,
	};
}
