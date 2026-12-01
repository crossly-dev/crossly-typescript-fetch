import { GetDeveloperAppResponseMeta, GetDeveloperAppResponseMetaFromJSON, GetDeveloperAppResponseMetaToJSON } from './GetDeveloperAppResponseMeta.ts';
import { ListDeveloperAppsItem, ListDeveloperAppsItemFromJSON, ListDeveloperAppsItemToJSON } from './ListDeveloperAppsItem.ts';
export interface GetDeveloperAppResponse {
	data: ListDeveloperAppsItem;
	meta: GetDeveloperAppResponseMeta;
}
export function GetDeveloperAppResponseFromJSON(json: any): GetDeveloperAppResponse {
	return GetDeveloperAppResponseFromJSONTyped(json, false);
}
export function GetDeveloperAppResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppResponse {
	if (json == null) return json;
	return {
		'data': ListDeveloperAppsItemFromJSON(json['data']),
		'meta': GetDeveloperAppResponseMetaFromJSON(json['meta']),
	};
}
export function GetDeveloperAppResponseToJSON(value?: GetDeveloperAppResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListDeveloperAppsItemToJSON(value.data),
		'meta': GetDeveloperAppResponseMetaToJSON(value.meta),
	};
}
