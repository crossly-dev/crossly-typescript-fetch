/** The band they actually shop in, from retail prices they were looking at. */
export interface GetBuyerPreferenceResponseDataPriceBand {
	p25Cents: number;
	medianCents: number;
	p75Cents: number;
}
export function GetBuyerPreferenceResponseDataPriceBandFromJSON(json: any): GetBuyerPreferenceResponseDataPriceBand {
	return GetBuyerPreferenceResponseDataPriceBandFromJSONTyped(json, false);
}
export function GetBuyerPreferenceResponseDataPriceBandFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPreferenceResponseDataPriceBand {
	if (json == null) return json;
	return {
		'p25Cents': json['p25Cents'],
		'medianCents': json['medianCents'],
		'p75Cents': json['p75Cents'],
	};
}
export function GetBuyerPreferenceResponseDataPriceBandToJSON(value?: GetBuyerPreferenceResponseDataPriceBand | null): any {
	if (value == null) return value;
	return {
		'p25Cents': value.p25Cents,
		'medianCents': value.medianCents,
		'p75Cents': value.p75Cents,
	};
}
