export interface GetActionLogFacetResponseOutcomes {
	value: string;
	count: number;
}
export function GetActionLogFacetResponseOutcomesFromJSON(json: any): GetActionLogFacetResponseOutcomes {
	return GetActionLogFacetResponseOutcomesFromJSONTyped(json, false);
}
export function GetActionLogFacetResponseOutcomesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetActionLogFacetResponseOutcomes {
	if (json == null) return json;
	return {
		'value': json['value'],
		'count': json['count'],
	};
}
export function GetActionLogFacetResponseOutcomesToJSON(value?: GetActionLogFacetResponseOutcomes | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'count': value.count,
	};
}
