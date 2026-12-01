import { ListCrmIntegrationsItem, ListCrmIntegrationsItemFromJSON, ListCrmIntegrationsItemToJSON } from './ListCrmIntegrationsItem.ts';
export interface CreateCrmIntegrationResponse {
	data: ListCrmIntegrationsItem;
}
export function CreateCrmIntegrationResponseFromJSON(json: any): CreateCrmIntegrationResponse {
	return CreateCrmIntegrationResponseFromJSONTyped(json, false);
}
export function CreateCrmIntegrationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCrmIntegrationResponse {
	if (json == null) return json;
	return {
		'data': ListCrmIntegrationsItemFromJSON(json['data']),
	};
}
export function CreateCrmIntegrationResponseToJSON(value?: CreateCrmIntegrationResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListCrmIntegrationsItemToJSON(value.data),
	};
}
