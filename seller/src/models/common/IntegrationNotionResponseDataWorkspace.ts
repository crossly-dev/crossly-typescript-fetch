export interface IntegrationNotionResponseDataWorkspace {
	id?: string | null;
	name?: string | null;
	icon?: string | null;
}
export function IntegrationNotionResponseDataWorkspaceFromJSON(json: any): IntegrationNotionResponseDataWorkspace {
	return IntegrationNotionResponseDataWorkspaceFromJSONTyped(json, false);
}
export function IntegrationNotionResponseDataWorkspaceFromJSONTyped(json: any, ignoreDiscriminator: boolean): IntegrationNotionResponseDataWorkspace {
	if (json == null) return json;
	return {
		'id': json['id'] ?? undefined,
		'name': json['name'] ?? undefined,
		'icon': json['icon'] ?? undefined,
	};
}
export function IntegrationNotionResponseDataWorkspaceToJSON(value?: IntegrationNotionResponseDataWorkspace | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'icon': value.icon,
	};
}
