export interface GetVaultMarketReportResponseRisers {
	bookKey: string;
	fromCents?: number | null;
	toCents?: number | null;
	trades: number;
	quality: GetVaultMarketReportResponseRisersQualityEnum;
	moveBps: number;
	name?: string | null;
	label?: string | null;
	imageUrl?: string | null;
}
export enum GetVaultMarketReportResponseRisersQualityEnum {
	None = 'none',
	C = 'C',
	A = 'A',
	B = 'B'
}
export function GetVaultMarketReportResponseRisersFromJSON(json: any): GetVaultMarketReportResponseRisers {
	return GetVaultMarketReportResponseRisersFromJSONTyped(json, false);
}
export function GetVaultMarketReportResponseRisersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketReportResponseRisers {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'fromCents': json['fromCents'] ?? undefined,
		'toCents': json['toCents'] ?? undefined,
		'trades': json['trades'],
		'quality': json['quality'],
		'moveBps': json['moveBps'],
		'name': json['name'] ?? undefined,
		'label': json['label'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function GetVaultMarketReportResponseRisersToJSON(value?: GetVaultMarketReportResponseRisers | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'fromCents': value.fromCents,
		'toCents': value.toCents,
		'trades': value.trades,
		'quality': value.quality,
		'moveBps': value.moveBps,
		'name': value.name,
		'label': value.label,
		'imageUrl': value.imageUrl,
	};
}
