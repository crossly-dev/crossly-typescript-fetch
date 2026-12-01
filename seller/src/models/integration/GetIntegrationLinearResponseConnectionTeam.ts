export interface GetIntegrationLinearResponseConnectionTeam {
	id: string;
	name?: string | null;
	key?: string | null;
}
export function GetIntegrationLinearResponseConnectionTeamFromJSON(json: any): GetIntegrationLinearResponseConnectionTeam {
	return GetIntegrationLinearResponseConnectionTeamFromJSONTyped(json, false);
}
export function GetIntegrationLinearResponseConnectionTeamFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationLinearResponseConnectionTeam {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'] ?? undefined,
		'key': json['key'] ?? undefined,
	};
}
export function GetIntegrationLinearResponseConnectionTeamToJSON(value?: GetIntegrationLinearResponseConnectionTeam | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'key': value.key,
	};
}
