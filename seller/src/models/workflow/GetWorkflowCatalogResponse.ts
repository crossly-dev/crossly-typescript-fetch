import { GetWorkflowCatalogResponseData, GetWorkflowCatalogResponseDataFromJSON, GetWorkflowCatalogResponseDataToJSON } from './GetWorkflowCatalogResponseData.ts';
export interface GetWorkflowCatalogResponse {
	data: GetWorkflowCatalogResponseData;
}
export function GetWorkflowCatalogResponseFromJSON(json: any): GetWorkflowCatalogResponse {
	return GetWorkflowCatalogResponseFromJSONTyped(json, false);
}
export function GetWorkflowCatalogResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowCatalogResponse {
	if (json == null) return json;
	return {
		'data': GetWorkflowCatalogResponseDataFromJSON(json['data']),
	};
}
export function GetWorkflowCatalogResponseToJSON(value?: GetWorkflowCatalogResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorkflowCatalogResponseDataToJSON(value.data),
	};
}
