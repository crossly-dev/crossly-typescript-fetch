export interface ListMarketBullionItem {
	id: string;
	name: string;
	path: string;
	imageUrl?: string | null;
	thumbUrl?: string | null;
	brand?: string | null;
	model?: string | null;
	metal: ListMarketBullionItemMetalEnum;
	form: ListMarketBullionItemFormEnum;
	size: ListMarketBullionItemSizeEnum;
	fineTroyOz: number;
	/** Lowest open ask in any condition; null = nobody is selling it yet. */
	lowestAskCents?: number | null;
	lastSaleCents?: number | null;
	meltCents?: number | null;
	premiumCents?: number | null;
	premiumPct?: number | null;
	pricePerOzCents?: number | null;
	popularity: number;
}
export enum ListMarketBullionItemMetalEnum {
	Gold = 'gold',
	Silver = 'silver',
	Platinum = 'platinum',
	Palladium = 'palladium'
}/**
*/
export enum ListMarketBullionItemFormEnum {
	BullionCoin = 'bullion_coin',
	Bar = 'bar',
	Round = 'round'
}/**
*/
export enum ListMarketBullionItemSizeEnum {
	Quarter = 'quarter',
	Fractional = 'fractional',
	Half = 'half',
	One = 'one',
	TwoFive = 'two-five',
	Ten = 'ten',
	Kilo = 'kilo',
	Large = 'large'
}
export function ListMarketBullionItemFromJSON(json: any): ListMarketBullionItem {
	return ListMarketBullionItemFromJSONTyped(json, false);
}
export function ListMarketBullionItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketBullionItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'path': json['path'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'thumbUrl': json['thumbUrl'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'model': json['model'] ?? undefined,
		'metal': json['metal'],
		'form': json['form'],
		'size': json['size'],
		'fineTroyOz': json['fineTroyOz'],
		'lowestAskCents': json['lowestAskCents'] ?? undefined,
		'lastSaleCents': json['lastSaleCents'] ?? undefined,
		'meltCents': json['meltCents'] ?? undefined,
		'premiumCents': json['premiumCents'] ?? undefined,
		'premiumPct': json['premiumPct'] ?? undefined,
		'pricePerOzCents': json['pricePerOzCents'] ?? undefined,
		'popularity': json['popularity'],
	};
}
export function ListMarketBullionItemToJSON(value?: ListMarketBullionItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'path': value.path,
		'imageUrl': value.imageUrl,
		'thumbUrl': value.thumbUrl,
		'brand': value.brand,
		'model': value.model,
		'metal': value.metal,
		'form': value.form,
		'size': value.size,
		'fineTroyOz': value.fineTroyOz,
		'lowestAskCents': value.lowestAskCents,
		'lastSaleCents': value.lastSaleCents,
		'meltCents': value.meltCents,
		'premiumCents': value.premiumCents,
		'premiumPct': value.premiumPct,
		'pricePerOzCents': value.pricePerOzCents,
		'popularity': value.popularity,
	};
}
