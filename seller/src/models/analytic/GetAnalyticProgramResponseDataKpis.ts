export interface GetAnalyticProgramResponseDataKpis {
	id: string;
	label: string;
	/** null = not known (never 0 standing in for "no data"). */
	value?: number | null;
	unit: GetAnalyticProgramResponseDataKpisUnitEnum;
	/** One short line under the number. */
	note?: string | null;
}
export enum GetAnalyticProgramResponseDataKpisUnitEnum {
	Days = 'days',
	Count = 'count',
	Rate = 'rate',
	Cents = 'cents',
	Ratio = 'ratio'
}
export function GetAnalyticProgramResponseDataKpisFromJSON(json: any): GetAnalyticProgramResponseDataKpis {
	return GetAnalyticProgramResponseDataKpisFromJSONTyped(json, false);
}
export function GetAnalyticProgramResponseDataKpisFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticProgramResponseDataKpis {
	if (json == null) return json;
	return {
		'id': json['id'],
		'label': json['label'],
		'value': json['value'] ?? undefined,
		'unit': json['unit'],
		'note': json['note'] ?? undefined,
	};
}
export function GetAnalyticProgramResponseDataKpisToJSON(value?: GetAnalyticProgramResponseDataKpis | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'label': value.label,
		'value': value.value,
		'unit': value.unit,
		'note': value.note,
	};
}
