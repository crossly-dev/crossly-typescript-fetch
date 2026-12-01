export interface WorldStaffPostingResponseDataCheckIn {
	graceMinutes: number;
	presenceRatio: number;
	requireCheckIn: boolean;
}
export function WorldStaffPostingResponseDataCheckInFromJSON(json: any): WorldStaffPostingResponseDataCheckIn {
	return WorldStaffPostingResponseDataCheckInFromJSONTyped(json, false);
}
export function WorldStaffPostingResponseDataCheckInFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldStaffPostingResponseDataCheckIn {
	if (json == null) return json;
	return {
		'graceMinutes': json['graceMinutes'],
		'presenceRatio': json['presenceRatio'],
		'requireCheckIn': json['requireCheckIn'],
	};
}
export function WorldStaffPostingResponseDataCheckInToJSON(value?: WorldStaffPostingResponseDataCheckIn | null): any {
	if (value == null) return value;
	return {
		'graceMinutes': value.graceMinutes,
		'presenceRatio': value.presenceRatio,
		'requireCheckIn': value.requireCheckIn,
	};
}
