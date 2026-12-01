export interface GetVaultMarketHealthResponseHedgesByKey {
	bookKey: string;
	flooredUnits: number;
	floorCents?: number | null;
	cappedUnits: number;
	capCents?: number | null;
}
export function GetVaultMarketHealthResponseHedgesByKeyFromJSON(json: any): GetVaultMarketHealthResponseHedgesByKey {
	return GetVaultMarketHealthResponseHedgesByKeyFromJSONTyped(json, false);
}
export function GetVaultMarketHealthResponseHedgesByKeyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHealthResponseHedgesByKey {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'flooredUnits': json['flooredUnits'],
		'floorCents': json['floorCents'] ?? undefined,
		'cappedUnits': json['cappedUnits'],
		'capCents': json['capCents'] ?? undefined,
	};
}
export function GetVaultMarketHealthResponseHedgesByKeyToJSON(value?: GetVaultMarketHealthResponseHedgesByKey | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'flooredUnits': value.flooredUnits,
		'floorCents': value.floorCents,
		'cappedUnits': value.cappedUnits,
		'capCents': value.capCents,
	};
}
