export interface ListWorldTradeTableBinderItem {
	/** Unique on this mat (the source row's id). */
	key: string;
	variantId: string;
	condition: string;
	gradeKey?: string | null;
	/** The owner's collection row it came from (visitor side), when there is one. */
	portfolioId?: string | null;
	name: string;
	imageUrl?: string | null;
	/** Market value at the time it was laid down (the Trade Block's valueTier), cents. */
	valueCents: number;
}
export function ListWorldTradeTableBinderItemFromJSON(json: any): ListWorldTradeTableBinderItem {
	return ListWorldTradeTableBinderItemFromJSONTyped(json, false);
}
export function ListWorldTradeTableBinderItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldTradeTableBinderItem {
	if (json == null) return json;
	return {
		'key': json['key'],
		'variantId': json['variantId'],
		'condition': json['condition'],
		'gradeKey': json['gradeKey'] ?? undefined,
		'portfolioId': json['portfolioId'] ?? undefined,
		'name': json['name'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'valueCents': json['valueCents'],
	};
}
export function ListWorldTradeTableBinderItemToJSON(value?: ListWorldTradeTableBinderItem | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'variantId': value.variantId,
		'condition': value.condition,
		'gradeKey': value.gradeKey,
		'portfolioId': value.portfolioId,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'valueCents': value.valueCents,
	};
}
