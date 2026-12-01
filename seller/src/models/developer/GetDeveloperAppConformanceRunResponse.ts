import { ListDeveloperAppConformanceRunsItem, ListDeveloperAppConformanceRunsItemFromJSON, ListDeveloperAppConformanceRunsItemToJSON } from './ListDeveloperAppConformanceRunsItem.ts';
export interface GetDeveloperAppConformanceRunResponse {
	data: ListDeveloperAppConformanceRunsItem;
}
export function GetDeveloperAppConformanceRunResponseFromJSON(json: any): GetDeveloperAppConformanceRunResponse {
	return GetDeveloperAppConformanceRunResponseFromJSONTyped(json, false);
}
export function GetDeveloperAppConformanceRunResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppConformanceRunResponse {
	if (json == null) return json;
	return {
		'data': ListDeveloperAppConformanceRunsItemFromJSON(json['data']),
	};
}
export function GetDeveloperAppConformanceRunResponseToJSON(value?: GetDeveloperAppConformanceRunResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListDeveloperAppConformanceRunsItemToJSON(value.data),
	};
}
