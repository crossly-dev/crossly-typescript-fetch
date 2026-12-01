import { ListDeveloperAppClientVersionsItem, ListDeveloperAppClientVersionsItemFromJSON, ListDeveloperAppClientVersionsItemToJSON } from './ListDeveloperAppClientVersionsItem.ts';
import { ListDeveloperAppConformanceRunsItem, ListDeveloperAppConformanceRunsItemFromJSON, ListDeveloperAppConformanceRunsItemToJSON } from './ListDeveloperAppConformanceRunsItem.ts';
export interface CreateDeveloperAppClientVersionResponseData {
	version: ListDeveloperAppClientVersionsItem;
	run: ListDeveloperAppConformanceRunsItem;
}
export function CreateDeveloperAppClientVersionResponseDataFromJSON(json: any): CreateDeveloperAppClientVersionResponseData {
	return CreateDeveloperAppClientVersionResponseDataFromJSONTyped(json, false);
}
export function CreateDeveloperAppClientVersionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDeveloperAppClientVersionResponseData {
	if (json == null) return json;
	return {
		'version': ListDeveloperAppClientVersionsItemFromJSON(json['version']),
		'run': ListDeveloperAppConformanceRunsItemFromJSON(json['run']),
	};
}
export function CreateDeveloperAppClientVersionResponseDataToJSON(value?: CreateDeveloperAppClientVersionResponseData | null): any {
	if (value == null) return value;
	return {
		'version': ListDeveloperAppClientVersionsItemToJSON(value.version),
		'run': ListDeveloperAppConformanceRunsItemToJSON(value.run),
	};
}
