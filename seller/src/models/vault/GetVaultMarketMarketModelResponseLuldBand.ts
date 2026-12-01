export interface GetVaultMarketMarketModelResponseLuldBand {
	referenceCents: number;
	bandBps: number;
	lowerCents: number;
	upperCents: number;
}
export function GetVaultMarketMarketModelResponseLuldBandFromJSON(json: any): GetVaultMarketMarketModelResponseLuldBand {
	return GetVaultMarketMarketModelResponseLuldBandFromJSONTyped(json, false);
}
export function GetVaultMarketMarketModelResponseLuldBandFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketModelResponseLuldBand {
	if (json == null) return json;
	return {
		'referenceCents': json['referenceCents'],
		'bandBps': json['bandBps'],
		'lowerCents': json['lowerCents'],
		'upperCents': json['upperCents'],
	};
}
export function GetVaultMarketMarketModelResponseLuldBandToJSON(value?: GetVaultMarketMarketModelResponseLuldBand | null): any {
	if (value == null) return value;
	return {
		'referenceCents': value.referenceCents,
		'bandBps': value.bandBps,
		'lowerCents': value.lowerCents,
		'upperCents': value.upperCents,
	};
}
