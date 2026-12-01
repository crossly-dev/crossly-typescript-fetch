export interface UpdatePriceRuleByIdRequest {
	enabled?: boolean;
	adjustPercent?: number | null;
	adjustFixed?: number | null;
	rounding?: UpdatePriceRuleByIdRequestRoundingEnum;
	minPrice?: number | null;
	maxPrice?: number | null;
	targetCurrency?: string | null;
	fxBufferPercent?: number;
	mode?: UpdatePriceRuleByIdRequestModeEnum;
	primaryPlatform?: string | null;
}
export enum UpdatePriceRuleByIdRequestRoundingEnum {
	_95 = '95',
	_99 = '99',
	None = 'none',
	Whole = 'whole'
}/**
*/
export enum UpdatePriceRuleByIdRequestModeEnum {
	Adjust = 'adjust',
	NetEqualize = 'net_equalize'
}
export function UpdatePriceRuleByIdRequestFromJSON(json: any): UpdatePriceRuleByIdRequest {
	return UpdatePriceRuleByIdRequestFromJSONTyped(json, false);
}
export function UpdatePriceRuleByIdRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePriceRuleByIdRequest {
	if (json == null) return json;
	return {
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
export function UpdatePriceRuleByIdRequestToJSON(value?: UpdatePriceRuleByIdRequest | null): any {
	if (value == null) return value;
	return {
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
