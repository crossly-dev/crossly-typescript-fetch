import { GetWorldAttendantResponseDataAttendantHoursDays, GetWorldAttendantResponseDataAttendantHoursDaysFromJSON, GetWorldAttendantResponseDataAttendantHoursDaysToJSON } from './GetWorldAttendantResponseDataAttendantHoursDays.ts';
export interface GetWorldAttendantResponseDataAttendantHours {
	timezone: string;
	days: GetWorldAttendantResponseDataAttendantHoursDays;
}
export function GetWorldAttendantResponseDataAttendantHoursFromJSON(json: any): GetWorldAttendantResponseDataAttendantHours {
	return GetWorldAttendantResponseDataAttendantHoursFromJSONTyped(json, false);
}
export function GetWorldAttendantResponseDataAttendantHoursFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAttendantHours {
	if (json == null) return json;
	return {
		'timezone': json['timezone'],
		'days': GetWorldAttendantResponseDataAttendantHoursDaysFromJSON(json['days']),
	};
}
export function GetWorldAttendantResponseDataAttendantHoursToJSON(value?: GetWorldAttendantResponseDataAttendantHours | null): any {
	if (value == null) return value;
	return {
		'timezone': value.timezone,
		'days': GetWorldAttendantResponseDataAttendantHoursDaysToJSON(value.days),
	};
}
