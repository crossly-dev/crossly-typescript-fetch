export interface GetWorldEconomyResponseDataHistory {
	version: number;
	summary: string;
	announcedAt: string;
	effectiveAt: string;
}
export function GetWorldEconomyResponseDataHistoryFromJSON(json: any): GetWorldEconomyResponseDataHistory {
	return GetWorldEconomyResponseDataHistoryFromJSONTyped(json, false);
}
export function GetWorldEconomyResponseDataHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEconomyResponseDataHistory {
	if (json == null) return json;
	return {
		'version': json['version'],
		'summary': json['summary'],
		'announcedAt': json['announcedAt'],
		'effectiveAt': json['effectiveAt'],
	};
}
export function GetWorldEconomyResponseDataHistoryToJSON(value?: GetWorldEconomyResponseDataHistory | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
		'summary': value.summary,
		'announcedAt': value.announcedAt,
		'effectiveAt': value.effectiveAt,
	};
}
