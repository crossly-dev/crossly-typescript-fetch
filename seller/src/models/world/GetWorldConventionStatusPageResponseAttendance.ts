export interface GetWorldConventionStatusPageResponseAttendance {
	walkIns: number;
}
export function GetWorldConventionStatusPageResponseAttendanceFromJSON(json: any): GetWorldConventionStatusPageResponseAttendance {
	return GetWorldConventionStatusPageResponseAttendanceFromJSONTyped(json, false);
}
export function GetWorldConventionStatusPageResponseAttendanceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionStatusPageResponseAttendance {
	if (json == null) return json;
	return {
		'walkIns': json['walkIns'],
	};
}
export function GetWorldConventionStatusPageResponseAttendanceToJSON(value?: GetWorldConventionStatusPageResponseAttendance | null): any {
	if (value == null) return value;
	return {
		'walkIns': value.walkIns,
	};
}
