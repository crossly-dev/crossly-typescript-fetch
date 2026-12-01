import { GetWorldCapabilityCatalogueResponseData, GetWorldCapabilityCatalogueResponseDataFromJSON, GetWorldCapabilityCatalogueResponseDataToJSON } from './GetWorldCapabilityCatalogueResponseData.ts';
export interface GetWorldCapabilityCatalogueResponse {
	data: GetWorldCapabilityCatalogueResponseData;
}
export function GetWorldCapabilityCatalogueResponseFromJSON(json: any): GetWorldCapabilityCatalogueResponse {
	return GetWorldCapabilityCatalogueResponseFromJSONTyped(json, false);
}
export function GetWorldCapabilityCatalogueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCapabilityCatalogueResponse {
	if (json == null) return json;
	return {
		'data': GetWorldCapabilityCatalogueResponseDataFromJSON(json['data']),
	};
}
export function GetWorldCapabilityCatalogueResponseToJSON(value?: GetWorldCapabilityCatalogueResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldCapabilityCatalogueResponseDataToJSON(value.data),
	};
}
