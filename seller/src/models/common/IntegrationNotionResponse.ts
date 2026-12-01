import { IntegrationNotionResponseData, IntegrationNotionResponseDataFromJSON, IntegrationNotionResponseDataToJSON } from './IntegrationNotionResponseData.ts';
export interface IntegrationNotionResponse {
	data: IntegrationNotionResponseData;
}
export function IntegrationNotionResponseFromJSON(json: any): IntegrationNotionResponse {
	return IntegrationNotionResponseFromJSONTyped(json, false);
}
export function IntegrationNotionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): IntegrationNotionResponse {
	if (json == null) return json;
	return {
		'data': IntegrationNotionResponseDataFromJSON(json['data']),
	};
}
export function IntegrationNotionResponseToJSON(value?: IntegrationNotionResponse | null): any {
	if (value == null) return value;
	return {
		'data': IntegrationNotionResponseDataToJSON(value.data),
	};
}
