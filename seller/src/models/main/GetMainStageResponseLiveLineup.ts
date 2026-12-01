export interface GetMainStageResponseLiveLineup {
	name: string;
	role: string;
	profile?: string | null;
}
export function GetMainStageResponseLiveLineupFromJSON(json: any): GetMainStageResponseLiveLineup {
	return GetMainStageResponseLiveLineupFromJSONTyped(json, false);
}
export function GetMainStageResponseLiveLineupFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMainStageResponseLiveLineup {
	if (json == null) return json;
	return {
		'name': json['name'],
		'role': json['role'],
		'profile': json['profile'] ?? undefined,
	};
}
export function GetMainStageResponseLiveLineupToJSON(value?: GetMainStageResponseLiveLineup | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'role': value.role,
		'profile': value.profile,
	};
}
