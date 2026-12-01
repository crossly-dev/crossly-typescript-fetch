export interface GetBookResponseDataByMarketplaceForm1099k {
	expected: boolean;
	reportedGrossCents?: number | null;
	differenceCents?: number | null;
	transactions: number;
}
export function GetBookResponseDataByMarketplaceForm1099kFromJSON(json: any): GetBookResponseDataByMarketplaceForm1099k {
	return GetBookResponseDataByMarketplaceForm1099kFromJSONTyped(json, false);
}
export function GetBookResponseDataByMarketplaceForm1099kFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataByMarketplaceForm1099k {
	if (json == null) return json;
	return {
		'expected': json['expected'],
		'reportedGrossCents': json['reportedGrossCents'] ?? undefined,
		'differenceCents': json['differenceCents'] ?? undefined,
		'transactions': json['transactions'],
	};
}
export function GetBookResponseDataByMarketplaceForm1099kToJSON(value?: GetBookResponseDataByMarketplaceForm1099k | null): any {
	if (value == null) return value;
	return {
		'expected': value.expected,
		'reportedGrossCents': value.reportedGrossCents,
		'differenceCents': value.differenceCents,
		'transactions': value.transactions,
	};
}
