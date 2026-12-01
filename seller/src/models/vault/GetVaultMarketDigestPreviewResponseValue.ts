export interface GetVaultMarketDigestPreviewResponseValue {
	/** Marked units valued at today's display mark. */
	markedNowCents: number;
	markedUnits: number;
	/** Units whose key has no display mark: counted, never valued. */
	unmarkedUnits: number;
	/** The units marked both now and a week ago: what moved, like for like. */
	comparableUnits: number;
	comparableNowCents: number;
	comparableThenCents: number;
	changeBps?: number | null;
}
export function GetVaultMarketDigestPreviewResponseValueFromJSON(json: any): GetVaultMarketDigestPreviewResponseValue {
	return GetVaultMarketDigestPreviewResponseValueFromJSONTyped(json, false);
}
export function GetVaultMarketDigestPreviewResponseValueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDigestPreviewResponseValue {
	if (json == null) return json;
	return {
		'markedNowCents': json['markedNowCents'],
		'markedUnits': json['markedUnits'],
		'unmarkedUnits': json['unmarkedUnits'],
		'comparableUnits': json['comparableUnits'],
		'comparableNowCents': json['comparableNowCents'],
		'comparableThenCents': json['comparableThenCents'],
		'changeBps': json['changeBps'] ?? undefined,
	};
}
export function GetVaultMarketDigestPreviewResponseValueToJSON(value?: GetVaultMarketDigestPreviewResponseValue | null): any {
	if (value == null) return value;
	return {
		'markedNowCents': value.markedNowCents,
		'markedUnits': value.markedUnits,
		'unmarkedUnits': value.unmarkedUnits,
		'comparableUnits': value.comparableUnits,
		'comparableNowCents': value.comparableNowCents,
		'comparableThenCents': value.comparableThenCents,
		'changeBps': value.changeBps,
	};
}
