export interface CreateBuyerActivityRequest {
	namespace: CreateBuyerActivityRequestNamespaceEnum;
	value: string;
	retailHost?: string;
	pagePriceCents?: number;
	pageCurrency?: string;
}
export enum CreateBuyerActivityRequestNamespaceEnum {
	Gtin = 'gtin',
	StyleCode = 'style_code',
	LegoSet = 'lego_set',
	Tcgplayer = 'tcgplayer',
	Discogs = 'discogs',
	Asin = 'asin'
}
export function CreateBuyerActivityRequestFromJSON(json: any): CreateBuyerActivityRequest {
	return CreateBuyerActivityRequestFromJSONTyped(json, false);
}
export function CreateBuyerActivityRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerActivityRequest {
	if (json == null) return json;
	return {
		'namespace': json['namespace'],
		'value': json['value'],
		'retailHost': json['retailHost'] ?? undefined,
		'pagePriceCents': json['pagePriceCents'] ?? undefined,
		'pageCurrency': json['pageCurrency'] ?? undefined,
	};
}
export function CreateBuyerActivityRequestToJSON(value?: CreateBuyerActivityRequest | null): any {
	if (value == null) return value;
	return {
		'namespace': value.namespace,
		'value': value.value,
		'retailHost': value.retailHost,
		'pagePriceCents': value.pagePriceCents,
		'pageCurrency': value.pageCurrency,
	};
}
