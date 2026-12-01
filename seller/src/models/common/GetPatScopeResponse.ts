import { ListAppsItemCapabilities, ListAppsItemCapabilitiesFromJSON, ListAppsItemCapabilitiesToJSON } from '../app/ListAppsItemCapabilities.ts';
export interface GetPatScopeResponse {
	scopes: Array<ListAppsItemCapabilities>;
}
export function GetPatScopeResponseFromJSON(json: any): GetPatScopeResponse {
	return GetPatScopeResponseFromJSONTyped(json, false);
}
export function GetPatScopeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPatScopeResponse {
	if (json == null) return json;
	return {
		'scopes': ((json['scopes'] as Array<any>).map(ListAppsItemCapabilitiesFromJSON)),
	};
}
export function GetPatScopeResponseToJSON(value?: GetPatScopeResponse | null): any {
	if (value == null) return value;
	return {
		'scopes': ((value.scopes as Array<any>).map(ListAppsItemCapabilitiesToJSON)),
	};
}
