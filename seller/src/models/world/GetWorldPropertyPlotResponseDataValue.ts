export interface GetWorldPropertyPlotResponseDataValue {
	lastSaleCents?: number | null;
	lastSoldAt?: string | null;
	estimateCents: number;
}
export function GetWorldPropertyPlotResponseDataValueFromJSON(json: any): GetWorldPropertyPlotResponseDataValue {
	return GetWorldPropertyPlotResponseDataValueFromJSONTyped(json, false);
}
export function GetWorldPropertyPlotResponseDataValueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPropertyPlotResponseDataValue {
	if (json == null) return json;
	return {
		'lastSaleCents': json['lastSaleCents'] ?? undefined,
		'lastSoldAt': json['lastSoldAt'] ?? undefined,
		'estimateCents': json['estimateCents'],
	};
}
export function GetWorldPropertyPlotResponseDataValueToJSON(value?: GetWorldPropertyPlotResponseDataValue | null): any {
	if (value == null) return value;
	return {
		'lastSaleCents': value.lastSaleCents,
		'lastSoldAt': value.lastSoldAt,
		'estimateCents': value.estimateCents,
	};
}
