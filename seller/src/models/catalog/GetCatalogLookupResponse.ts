import { GetCatalogLookupResponseData, GetCatalogLookupResponseDataFromJSON, GetCatalogLookupResponseDataToJSON } from './GetCatalogLookupResponseData.ts';
import { GetCatalogLookupResponseMeta, GetCatalogLookupResponseMetaFromJSON, GetCatalogLookupResponseMetaToJSON } from './GetCatalogLookupResponseMeta.ts';
export interface GetCatalogLookupResponse {
	data: GetCatalogLookupResponseData;
	meta: GetCatalogLookupResponseMeta;
}
export function GetCatalogLookupResponseFromJSON(json: any): GetCatalogLookupResponse {
	return GetCatalogLookupResponseFromJSONTyped(json, false);
}
export function GetCatalogLookupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCatalogLookupResponse {
	if (json == null) return json;
	return {
		'data': GetCatalogLookupResponseDataFromJSON(json['data']),
		'meta': GetCatalogLookupResponseMetaFromJSON(json['meta']),
	};
}
export function GetCatalogLookupResponseToJSON(value?: GetCatalogLookupResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCatalogLookupResponseDataToJSON(value.data),
		'meta': GetCatalogLookupResponseMetaToJSON(value.meta),
	};
}
