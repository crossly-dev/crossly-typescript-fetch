export interface GetWorldConventionHallResponseProblems {
	objectId?: string | null;
	/** 'error' refuses the save; 'warning' saves and says so. */
	level: GetWorldConventionHallResponseProblemsLevelEnum;
	message: string;
}
export enum GetWorldConventionHallResponseProblemsLevelEnum {
	Warning = 'warning',
	Error = 'error'
}
export function GetWorldConventionHallResponseProblemsFromJSON(json: any): GetWorldConventionHallResponseProblems {
	return GetWorldConventionHallResponseProblemsFromJSONTyped(json, false);
}
export function GetWorldConventionHallResponseProblemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionHallResponseProblems {
	if (json == null) return json;
	return {
		'objectId': json['objectId'] ?? undefined,
		'level': json['level'],
		'message': json['message'],
	};
}
export function GetWorldConventionHallResponseProblemsToJSON(value?: GetWorldConventionHallResponseProblems | null): any {
	if (value == null) return value;
	return {
		'objectId': value.objectId,
		'level': value.level,
		'message': value.message,
	};
}
