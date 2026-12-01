import { UpdateWorldAttendantRequestHoursDays, UpdateWorldAttendantRequestHoursDaysFromJSON, UpdateWorldAttendantRequestHoursDaysToJSON } from './UpdateWorldAttendantRequestHoursDays.ts';
export interface UpdateWorldAttendantRequestHours {
	timezone: string;
	days: UpdateWorldAttendantRequestHoursDays;
}
export function UpdateWorldAttendantRequestHoursFromJSON(json: any): UpdateWorldAttendantRequestHours {
	return UpdateWorldAttendantRequestHoursFromJSONTyped(json, false);
}
export function UpdateWorldAttendantRequestHoursFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAttendantRequestHours {
	if (json == null) return json;
	return {
		'timezone': json['timezone'],
		'days': UpdateWorldAttendantRequestHoursDaysFromJSON(json['days']),
	};
}
export function UpdateWorldAttendantRequestHoursToJSON(value?: UpdateWorldAttendantRequestHours | null): any {
	if (value == null) return value;
	return {
		'timezone': value.timezone,
		'days': UpdateWorldAttendantRequestHoursDaysToJSON(value.days),
	};
}
