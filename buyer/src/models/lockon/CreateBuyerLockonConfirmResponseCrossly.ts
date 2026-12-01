export interface CreateBuyerLockonConfirmResponseCrossly {
	slug: string;
	title: string;
	priceCents: number;
	currency: string;
	condition?: string | null;
	imageUrl?: string | null;
	url: string;
}
export function CreateBuyerLockonConfirmResponseCrosslyFromJSON(json: any): CreateBuyerLockonConfirmResponseCrossly {
	return CreateBuyerLockonConfirmResponseCrosslyFromJSONTyped(json, false);
}
export function CreateBuyerLockonConfirmResponseCrosslyFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonConfirmResponseCrossly {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'title': json['title'],
		'priceCents': json['priceCents'],
		'currency': json['currency'],
		'condition': json['condition'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'url': json['url'],
	};
}
export function CreateBuyerLockonConfirmResponseCrosslyToJSON(value?: CreateBuyerLockonConfirmResponseCrossly | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'title': value.title,
		'priceCents': value.priceCents,
		'currency': value.currency,
		'condition': value.condition,
		'imageUrl': value.imageUrl,
		'url': value.url,
	};
}
