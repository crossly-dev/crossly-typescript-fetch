export interface CreateDiscountCodeRequestRulesLimitsRegions {
	allowCountries?: Array<string>;
	blockCountries?: Array<string>;
	allowStates?: Array<string>;
	blockStates?: Array<string>;
	allowPostalPrefixes?: Array<string>;
	blockPostalPrefixes?: Array<string>;
	caps?: Array<{ [key: string]: any; }>;
}
export function CreateDiscountCodeRequestRulesLimitsRegionsFromJSON(json: any): CreateDiscountCodeRequestRulesLimitsRegions {
	return CreateDiscountCodeRequestRulesLimitsRegionsFromJSONTyped(json, false);
}
export function CreateDiscountCodeRequestRulesLimitsRegionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequestRulesLimitsRegions {
	if (json == null) return json;
	return {
		'allowCountries': json['allowCountries'] ?? undefined,
		'blockCountries': json['blockCountries'] ?? undefined,
		'allowStates': json['allowStates'] ?? undefined,
		'blockStates': json['blockStates'] ?? undefined,
		'allowPostalPrefixes': json['allowPostalPrefixes'] ?? undefined,
		'blockPostalPrefixes': json['blockPostalPrefixes'] ?? undefined,
		'caps': json['caps'] ?? undefined,
	};
}
export function CreateDiscountCodeRequestRulesLimitsRegionsToJSON(value?: CreateDiscountCodeRequestRulesLimitsRegions | null): any {
	if (value == null) return value;
	return {
		'allowCountries': value.allowCountries,
		'blockCountries': value.blockCountries,
		'allowStates': value.allowStates,
		'blockStates': value.blockStates,
		'allowPostalPrefixes': value.allowPostalPrefixes,
		'blockPostalPrefixes': value.blockPostalPrefixes,
		'caps': value.caps,
	};
}
