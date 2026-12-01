export interface GetIntegrationResponseGroups {
	kind: GetIntegrationResponseGroupsKindEnum;
	rows: Array<{ [key: string]: any; }>;
}
export enum GetIntegrationResponseGroupsKindEnum {
	Email = 'email',
	Ai = 'ai',
	Crm = 'crm',
	Design = 'design'
}
export function GetIntegrationResponseGroupsFromJSON(json: any): GetIntegrationResponseGroups {
	return GetIntegrationResponseGroupsFromJSONTyped(json, false);
}
export function GetIntegrationResponseGroupsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationResponseGroups {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'rows': json['rows'],
	};
}
export function GetIntegrationResponseGroupsToJSON(value?: GetIntegrationResponseGroups | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'rows': value.rows,
	};
}
