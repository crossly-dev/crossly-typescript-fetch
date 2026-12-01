export interface GetVaultMarketTaxResponseTotalsSales {
	count: number;
	proceedsCents: number;
	basisKnownCount: number;
	unknownBasisCount: number;
}
export function GetVaultMarketTaxResponseTotalsSalesFromJSON(json: any): GetVaultMarketTaxResponseTotalsSales {
	return GetVaultMarketTaxResponseTotalsSalesFromJSONTyped(json, false);
}
export function GetVaultMarketTaxResponseTotalsSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponseTotalsSales {
	if (json == null) return json;
	return {
		'count': json['count'],
		'proceedsCents': json['proceedsCents'],
		'basisKnownCount': json['basisKnownCount'],
		'unknownBasisCount': json['unknownBasisCount'],
	};
}
export function GetVaultMarketTaxResponseTotalsSalesToJSON(value?: GetVaultMarketTaxResponseTotalsSales | null): any {
	if (value == null) return value;
	return {
		'count': value.count,
		'proceedsCents': value.proceedsCents,
		'basisKnownCount': value.basisKnownCount,
		'unknownBasisCount': value.unknownBasisCount,
	};
}
