export interface GetVaultMarketReportResponseIndexes {
	slug: string;
	name: string;
	kind: string;
	startLevel?: number | null;
	endLevel: number;
	endDay?: string | null;
	constituents: number;
	changeBps?: number | null;
}
export function GetVaultMarketReportResponseIndexesFromJSON(json: any): GetVaultMarketReportResponseIndexes {
	return GetVaultMarketReportResponseIndexesFromJSONTyped(json, false);
}
export function GetVaultMarketReportResponseIndexesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketReportResponseIndexes {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'name': json['name'],
		'kind': json['kind'],
		'startLevel': json['startLevel'] ?? undefined,
		'endLevel': json['endLevel'],
		'endDay': json['endDay'] ?? undefined,
		'constituents': json['constituents'],
		'changeBps': json['changeBps'] ?? undefined,
	};
}
export function GetVaultMarketReportResponseIndexesToJSON(value?: GetVaultMarketReportResponseIndexes | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'name': value.name,
		'kind': value.kind,
		'startLevel': value.startLevel,
		'endLevel': value.endLevel,
		'endDay': value.endDay,
		'constituents': value.constituents,
		'changeBps': value.changeBps,
	};
}
