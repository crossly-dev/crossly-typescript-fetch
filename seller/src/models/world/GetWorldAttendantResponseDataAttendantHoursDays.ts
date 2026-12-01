export interface GetWorldAttendantResponseDataAttendantHoursDays {
	_0?: { [key: string]: any; } | null;
	_1?: { [key: string]: any; } | null;
	_2?: { [key: string]: any; } | null;
	_3?: { [key: string]: any; } | null;
	_4?: { [key: string]: any; } | null;
	_5?: { [key: string]: any; } | null;
	_6?: { [key: string]: any; } | null;
}
export function GetWorldAttendantResponseDataAttendantHoursDaysFromJSON(json: any): GetWorldAttendantResponseDataAttendantHoursDays {
	return GetWorldAttendantResponseDataAttendantHoursDaysFromJSONTyped(json, false);
}
export function GetWorldAttendantResponseDataAttendantHoursDaysFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAttendantHoursDays {
	if (json == null) return json;
	return {
		'_0': json['0'] ?? undefined,
		'_1': json['1'] ?? undefined,
		'_2': json['2'] ?? undefined,
		'_3': json['3'] ?? undefined,
		'_4': json['4'] ?? undefined,
		'_5': json['5'] ?? undefined,
		'_6': json['6'] ?? undefined,
	};
}
export function GetWorldAttendantResponseDataAttendantHoursDaysToJSON(value?: GetWorldAttendantResponseDataAttendantHoursDays | null): any {
	if (value == null) return value;
	return {
		'0': value._0,
		'1': value._1,
		'2': value._2,
		'3': value._3,
		'4': value._4,
		'5': value._5,
		'6': value._6,
	};
}
