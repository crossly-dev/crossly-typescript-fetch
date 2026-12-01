export interface UpdateIntegrationNotionPageRequest {
	pageId: string;
}
export function UpdateIntegrationNotionPageRequestFromJSON(json: any): UpdateIntegrationNotionPageRequest {
	return UpdateIntegrationNotionPageRequestFromJSONTyped(json, false);
}
export function UpdateIntegrationNotionPageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationNotionPageRequest {
	if (json == null) return json;
	return {
		'pageId': json['pageId'],
	};
}
export function UpdateIntegrationNotionPageRequestToJSON(value?: UpdateIntegrationNotionPageRequest | null): any {
	if (value == null) return value;
	return {
		'pageId': value.pageId,
	};
}
