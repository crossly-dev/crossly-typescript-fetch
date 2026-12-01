import { GetDeveloperAppResponseMetaStores, GetDeveloperAppResponseMetaStoresFromJSON, GetDeveloperAppResponseMetaStoresToJSON } from './GetDeveloperAppResponseMetaStores.ts';
export interface GetDeveloperAppResponseMeta {
	stores: Array<GetDeveloperAppResponseMetaStores>;
}
export function GetDeveloperAppResponseMetaFromJSON(json: any): GetDeveloperAppResponseMeta {
	return GetDeveloperAppResponseMetaFromJSONTyped(json, false);
}
export function GetDeveloperAppResponseMetaFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppResponseMeta {
	if (json == null) return json;
	return {
		'stores': ((json['stores'] as Array<any>).map(GetDeveloperAppResponseMetaStoresFromJSON)),
	};
}
export function GetDeveloperAppResponseMetaToJSON(value?: GetDeveloperAppResponseMeta | null): any {
	if (value == null) return value;
	return {
		'stores': ((value.stores as Array<any>).map(GetDeveloperAppResponseMetaStoresToJSON)),
	};
}
