export interface ListPriceRulesItem {
	id: string;
	name?: string | null;
	createdAt: string;
	updatedAt: string;
	platform: string;
	accountSlot?: number | null;
	categoryPrefix?: string | null;
	enabled: boolean;
	adjustPercent?: number | null;
	adjustFixed?: number | null;
	rounding: ListPriceRulesItemRoundingEnum;
	minPrice?: number | null;
	maxPrice?: number | null;
	targetCurrency?: string | null;
	fxBufferPercent: number;
	/** Present only on a net_equalize rule. */
	mode?: ListPriceRulesItemModeEnum;
	primaryPlatform?: string | null;
}
export enum ListPriceRulesItemRoundingEnum {
	None = 'none',
	_99 = '99',
	_95 = '95',
	Whole = 'whole'
}/**
*/
export enum ListPriceRulesItemModeEnum {
	NetEqualize = 'net_equalize'
}
export function ListPriceRulesItemFromJSON(json: any): ListPriceRulesItem {
	return ListPriceRulesItemFromJSONTyped(json, false);
}
export function ListPriceRulesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPriceRulesItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'] ?? undefined,
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
		'platform': json['platform'],
		'accountSlot': json['accountSlot'] ?? undefined,
		'categoryPrefix': json['categoryPrefix'] ?? undefined,
		'enabled': json['enabled'],
		'adjustPercent': json['adjustPercent'] ?? undefined,
		'adjustFixed': json['adjustFixed'] ?? undefined,
		'rounding': json['rounding'],
		'minPrice': json['minPrice'] ?? undefined,
		'maxPrice': json['maxPrice'] ?? undefined,
		'targetCurrency': json['targetCurrency'] ?? undefined,
		'fxBufferPercent': json['fxBufferPercent'],
		'mode': json['mode'] ?? undefined,
		'primaryPlatform': json['primaryPlatform'] ?? undefined,
	};
}
export function ListPriceRulesItemToJSON(value?: ListPriceRulesItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
		'platform': value.platform,
		'accountSlot': value.accountSlot,
		'categoryPrefix': value.categoryPrefix,
		'enabled': value.enabled,
		'adjustPercent': value.adjustPercent,
		'adjustFixed': value.adjustFixed,
		'rounding': value.rounding,
		'minPrice': value.minPrice,
		'maxPrice': value.maxPrice,
		'targetCurrency': value.targetCurrency,
		'fxBufferPercent': value.fxBufferPercent,
		'mode': value.mode,
		'primaryPlatform': value.primaryPlatform,
	};
}
