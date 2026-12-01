export interface GetMarketProductResponseDataMetal {
	metal: GetMarketProductResponseDataMetalMetalEnum;
	form?: string | null;
	grossWeightMg?: number | null;
	finenessPpm?: number | null;
	/** Null when purity is unknown — no melt is shown, never a guessed one. */
	fineTroyOz?: number | null;
	meltCents?: number | null;
	spotCentsPerOz?: number | null;
	spotAt?: string | null;
	spotStale: boolean;
}
export enum GetMarketProductResponseDataMetalMetalEnum {
	Gold = 'gold',
	Silver = 'silver',
	Platinum = 'platinum',
	Palladium = 'palladium'
}
export function GetMarketProductResponseDataMetalFromJSON(json: any): GetMarketProductResponseDataMetal {
	return GetMarketProductResponseDataMetalFromJSONTyped(json, false);
}
export function GetMarketProductResponseDataMetalFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductResponseDataMetal {
	if (json == null) return json;
	return {
		'metal': json['metal'],
		'form': json['form'] ?? undefined,
		'grossWeightMg': json['grossWeightMg'] ?? undefined,
		'finenessPpm': json['finenessPpm'] ?? undefined,
		'fineTroyOz': json['fineTroyOz'] ?? undefined,
		'meltCents': json['meltCents'] ?? undefined,
		'spotCentsPerOz': json['spotCentsPerOz'] ?? undefined,
		'spotAt': json['spotAt'] ?? undefined,
		'spotStale': json['spotStale'],
	};
}
export function GetMarketProductResponseDataMetalToJSON(value?: GetMarketProductResponseDataMetal | null): any {
	if (value == null) return value;
	return {
		'metal': value.metal,
		'form': value.form,
		'grossWeightMg': value.grossWeightMg,
		'finenessPpm': value.finenessPpm,
		'fineTroyOz': value.fineTroyOz,
		'meltCents': value.meltCents,
		'spotCentsPerOz': value.spotCentsPerOz,
		'spotAt': value.spotAt,
		'spotStale': value.spotStale,
	};
}
