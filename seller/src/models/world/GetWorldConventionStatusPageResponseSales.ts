export interface GetWorldConventionStatusPageResponseSales {
	count: number;
	grossCents: number;
	shareCents: number;
}
export function GetWorldConventionStatusPageResponseSalesFromJSON(json: any): GetWorldConventionStatusPageResponseSales {
	return GetWorldConventionStatusPageResponseSalesFromJSONTyped(json, false);
}
export function GetWorldConventionStatusPageResponseSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionStatusPageResponseSales {
	if (json == null) return json;
	return {
		'count': json['count'],
		'grossCents': json['grossCents'],
		'shareCents': json['shareCents'],
	};
}
export function GetWorldConventionStatusPageResponseSalesToJSON(value?: GetWorldConventionStatusPageResponseSales | null): any {
	if (value == null) return value;
	return {
		'count': value.count,
		'grossCents': value.grossCents,
		'shareCents': value.shareCents,
	};
}
