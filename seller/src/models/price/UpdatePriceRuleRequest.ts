export interface UpdatePriceRuleRequest {
	platform: string;
	accountSlot?: number | null;
	categoryPrefix?: string | null;
	enabled?: boolean;
	adjustPercent?: number | null;
	adjustFixed?: number | null;
	rounding?: UpdatePriceRuleRequestRoundingEnum;
	minPrice?: number | null;
	maxPrice?: number | null;
	targetCurrency?: string | null;
	fxBufferPercent?: number;
	mode?: UpdatePriceRuleRequestModeEnum;
	primaryPlatform?: string | null;
}
export enum UpdatePriceRuleRequestRoundingEnum {
	_95 = '95',
	_99 = '99',
	None = 'none',
	Whole = 'whole'
}/**
*/
export enum UpdatePriceRuleRequestModeEnum {
	Adjust = 'adjust',
	NetEqualize = 'net_equalize'
}
export function UpdatePriceRuleRequestFromJSON(json: any): UpdatePriceRuleRequest {
	return UpdatePriceRuleRequestFromJSONTyped(json, false);
}
export function UpdatePriceRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePriceRuleRequest {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'accountSlot': json['accountSlot'] ?? undefined,
		'categoryPrefix': json['categoryPrefix'] ?? undefined,
		'enabled': json['enabled'] ?? undefined,
		'adjustPercent': json['adjustPercent'] ?? undefined,
		'adjustFixed': json['adjustFixed'] ?? undefined,
		'rounding': json['rounding'] ?? undefined,
		'minPrice': json['minPrice'] ?? undefined,
		'maxPrice': json['maxPrice'] ?? undefined,
		'targetCurrency': json['targetCurrency'] ?? undefined,
		'fxBufferPercent': json['fxBufferPercent'] ?? undefined,
		'mode': json['mode'] ?? undefined,
		'primaryPlatform': json['primaryPlatform'] ?? undefined,
	};
}
export function UpdatePriceRuleRequestToJSON(value?: UpdatePriceRuleRequest | null): any {
	if (value == null) return value;
	return {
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
