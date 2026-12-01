export interface CreateTeamLeaveResponse {
	ok: boolean;
	leftCount: number;
}
export function CreateTeamLeaveResponseFromJSON(json: any): CreateTeamLeaveResponse {
	return CreateTeamLeaveResponseFromJSONTyped(json, false);
}
export function CreateTeamLeaveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamLeaveResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'leftCount': json['leftCount'],
	};
}
export function CreateTeamLeaveResponseToJSON(value?: CreateTeamLeaveResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'leftCount': value.leftCount,
	};
}
