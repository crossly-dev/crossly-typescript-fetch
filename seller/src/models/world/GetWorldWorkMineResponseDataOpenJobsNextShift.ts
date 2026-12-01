export interface GetWorldWorkMineResponseDataOpenJobsNextShift {
	startsAt: string;
	endsAt: string;
}
export function GetWorldWorkMineResponseDataOpenJobsNextShiftFromJSON(json: any): GetWorldWorkMineResponseDataOpenJobsNextShift {
	return GetWorldWorkMineResponseDataOpenJobsNextShiftFromJSONTyped(json, false);
}
export function GetWorldWorkMineResponseDataOpenJobsNextShiftFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkMineResponseDataOpenJobsNextShift {
	if (json == null) return json;
	return {
		'startsAt': json['startsAt'],
		'endsAt': json['endsAt'],
	};
}
export function GetWorldWorkMineResponseDataOpenJobsNextShiftToJSON(value?: GetWorldWorkMineResponseDataOpenJobsNextShift | null): any {
	if (value == null) return value;
	return {
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
	};
}
