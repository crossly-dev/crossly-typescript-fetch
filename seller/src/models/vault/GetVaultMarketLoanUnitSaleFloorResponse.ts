export interface GetVaultMarketLoanUnitSaleFloorResponse {
	floorCents: number;
	owedCents: number;
	otherUnitsCarryCents: number;
}
export function GetVaultMarketLoanUnitSaleFloorResponseFromJSON(json: any): GetVaultMarketLoanUnitSaleFloorResponse {
	return GetVaultMarketLoanUnitSaleFloorResponseFromJSONTyped(json, false);
}
export function GetVaultMarketLoanUnitSaleFloorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLoanUnitSaleFloorResponse {
	if (json == null) return json;
	return {
		'floorCents': json['floorCents'],
		'owedCents': json['owedCents'],
		'otherUnitsCarryCents': json['otherUnitsCarryCents'],
	};
}
export function GetVaultMarketLoanUnitSaleFloorResponseToJSON(value?: GetVaultMarketLoanUnitSaleFloorResponse | null): any {
	if (value == null) return value;
	return {
		'floorCents': value.floorCents,
		'owedCents': value.owedCents,
		'otherUnitsCarryCents': value.otherUnitsCarryCents,
	};
}
