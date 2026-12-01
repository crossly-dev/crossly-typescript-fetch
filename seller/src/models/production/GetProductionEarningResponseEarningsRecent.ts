export interface GetProductionEarningResponseEarningsRecent {
	id: string;
	deltaBaseUnits: string;
	memo?: string | null;
	unitId?: string | null;
	createdAt: string;
}
export function GetProductionEarningResponseEarningsRecentFromJSON(json: any): GetProductionEarningResponseEarningsRecent {
	return GetProductionEarningResponseEarningsRecentFromJSONTyped(json, false);
}
export function GetProductionEarningResponseEarningsRecentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionEarningResponseEarningsRecent {
	if (json == null) return json;
	return {
		'id': json['id'],
		'deltaBaseUnits': json['deltaBaseUnits'],
		'memo': json['memo'] ?? undefined,
		'unitId': json['unitId'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function GetProductionEarningResponseEarningsRecentToJSON(value?: GetProductionEarningResponseEarningsRecent | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'deltaBaseUnits': value.deltaBaseUnits,
		'memo': value.memo,
		'unitId': value.unitId,
		'createdAt': value.createdAt,
	};
}
