export interface GetIntegrationLinearResponseConnectionProject {
	id: string;
	name?: string | null;
}
export function GetIntegrationLinearResponseConnectionProjectFromJSON(json: any): GetIntegrationLinearResponseConnectionProject {
	return GetIntegrationLinearResponseConnectionProjectFromJSONTyped(json, false);
}
export function GetIntegrationLinearResponseConnectionProjectFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationLinearResponseConnectionProject {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'] ?? undefined,
	};
}
export function GetIntegrationLinearResponseConnectionProjectToJSON(value?: GetIntegrationLinearResponseConnectionProject | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
	};
}
