export interface ListMarketProductsItem {
	id: string;
	name: string;
	brand?: string | null;
	model?: string | null;
	categorySlug: string;
	styleCode?: string | null;
	imageUrl?: string | null;
	lowestAskCentsFrom?: number | null;
	highestBidCents?: number | null;
	lastSaleCents?: number | null;
	tradesCount: number;
	gradedGradeKeys: Array<string>;
}
export function ListMarketProductsItemFromJSON(json: any): ListMarketProductsItem {
	return ListMarketProductsItemFromJSONTyped(json, false);
}
export function ListMarketProductsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketProductsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'brand': json['brand'] ?? undefined,
		'model': json['model'] ?? undefined,
		'categorySlug': json['categorySlug'],
		'styleCode': json['styleCode'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'lowestAskCentsFrom': json['lowestAskCentsFrom'] ?? undefined,
		'highestBidCents': json['highestBidCents'] ?? undefined,
		'lastSaleCents': json['lastSaleCents'] ?? undefined,
		'tradesCount': json['tradesCount'],
		'gradedGradeKeys': json['gradedGradeKeys'],
	};
}
export function ListMarketProductsItemToJSON(value?: ListMarketProductsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'brand': value.brand,
		'model': value.model,
		'categorySlug': value.categorySlug,
		'styleCode': value.styleCode,
		'imageUrl': value.imageUrl,
		'lowestAskCentsFrom': value.lowestAskCentsFrom,
		'highestBidCents': value.highestBidCents,
		'lastSaleCents': value.lastSaleCents,
		'tradesCount': value.tradesCount,
		'gradedGradeKeys': value.gradedGradeKeys,
	};
}
