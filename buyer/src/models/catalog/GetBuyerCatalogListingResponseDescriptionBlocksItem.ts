export interface GetBuyerCatalogListingResponseDescriptionBlocksItem {
	type: string;
	text?: string;
	inlines?: Array<{ [key: string]: any; }>;
	ordered?: boolean;
	items?: Array<Array<{ [key: string]: any; }>>;
	rows?: Array<{ [key: string]: any; }>;
}
export function GetBuyerCatalogListingResponseDescriptionBlocksItemFromJSON(json: any): GetBuyerCatalogListingResponseDescriptionBlocksItem {
	return GetBuyerCatalogListingResponseDescriptionBlocksItemFromJSONTyped(json, false);
}
export function GetBuyerCatalogListingResponseDescriptionBlocksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingResponseDescriptionBlocksItem {
	if (json == null) return json;
	return {
		'type': json['type'],
		'text': json['text'] ?? undefined,
		'inlines': json['inlines'] ?? undefined,
		'ordered': json['ordered'] ?? undefined,
		'items': json['items'] ?? undefined,
		'rows': json['rows'] ?? undefined,
	};
}
export function GetBuyerCatalogListingResponseDescriptionBlocksItemToJSON(value?: GetBuyerCatalogListingResponseDescriptionBlocksItem | null): any {
	if (value == null) return value;
	return {
		'type': value.type,
		'text': value.text,
		'inlines': value.inlines,
		'ordered': value.ordered,
		'items': value.items,
		'rows': value.rows,
	};
}
