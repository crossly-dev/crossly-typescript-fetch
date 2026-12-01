import { GetIntegrationResponseGroups, GetIntegrationResponseGroupsFromJSON, GetIntegrationResponseGroupsToJSON } from './GetIntegrationResponseGroups.ts';
export interface GetIntegrationResponse {
	storefrontId?: string | null;
	groups: Array<GetIntegrationResponseGroups>;
}
export function GetIntegrationResponseFromJSON(json: any): GetIntegrationResponse {
	return GetIntegrationResponseFromJSONTyped(json, false);
}
export function GetIntegrationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationResponse {
	if (json == null) return json;
	return {
		'storefrontId': json['storefrontId'] ?? undefined,
		'groups': ((json['groups'] as Array<any>).map(GetIntegrationResponseGroupsFromJSON)),
	};
}
export function GetIntegrationResponseToJSON(value?: GetIntegrationResponse | null): any {
	if (value == null) return value;
	return {
		'storefrontId': value.storefrontId,
		'groups': ((value.groups as Array<any>).map(GetIntegrationResponseGroupsToJSON)),
	};
}
