import { GetShowroomCatalogResponseData, GetShowroomCatalogResponseDataFromJSON, GetShowroomCatalogResponseDataToJSON } from './GetShowroomCatalogResponseData.ts';
export interface GetShowroomCatalogResponse {
	data: GetShowroomCatalogResponseData;
}
export function GetShowroomCatalogResponseFromJSON(json: any): GetShowroomCatalogResponse {
	return GetShowroomCatalogResponseFromJSONTyped(json, false);
}
export function GetShowroomCatalogResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomCatalogResponse {
	if (json == null) return json;
	return {
		'data': GetShowroomCatalogResponseDataFromJSON(json['data']),
	};
}
export function GetShowroomCatalogResponseToJSON(value?: GetShowroomCatalogResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetShowroomCatalogResponseDataToJSON(value.data),
	};
}
