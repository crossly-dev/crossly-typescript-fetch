export interface CreateVariationGroupGenerateMatrixRequestCells {
	options: { [key: string]: any; };
	listingId?: string | null;
	price?: number | null;
	quantity?: number | null;
	sku?: string | null;
}
export function CreateVariationGroupGenerateMatrixRequestCellsFromJSON(json: any): CreateVariationGroupGenerateMatrixRequestCells {
	return CreateVariationGroupGenerateMatrixRequestCellsFromJSONTyped(json, false);
}
export function CreateVariationGroupGenerateMatrixRequestCellsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupGenerateMatrixRequestCells {
	if (json == null) return json;
	return {
		'options': json['options'],
		'listingId': json['listingId'] ?? undefined,
		'price': json['price'] ?? undefined,
		'quantity': json['quantity'] ?? undefined,
		'sku': json['sku'] ?? undefined,
	};
}
export function CreateVariationGroupGenerateMatrixRequestCellsToJSON(value?: CreateVariationGroupGenerateMatrixRequestCells | null): any {
	if (value == null) return value;
	return {
		'options': value.options,
		'listingId': value.listingId,
		'price': value.price,
		'quantity': value.quantity,
		'sku': value.sku,
	};
}
