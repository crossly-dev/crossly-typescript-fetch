import { GetHubAgentGuardrailResponseData, GetHubAgentGuardrailResponseDataFromJSON, GetHubAgentGuardrailResponseDataToJSON } from './GetHubAgentGuardrailResponseData.ts';
export interface GetHubAgentGuardrailResponse {
	data: GetHubAgentGuardrailResponseData;
}
export function GetHubAgentGuardrailResponseFromJSON(json: any): GetHubAgentGuardrailResponse {
	return GetHubAgentGuardrailResponseFromJSONTyped(json, false);
}
export function GetHubAgentGuardrailResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHubAgentGuardrailResponse {
	if (json == null) return json;
	return {
		'data': GetHubAgentGuardrailResponseDataFromJSON(json['data']),
	};
}
export function GetHubAgentGuardrailResponseToJSON(value?: GetHubAgentGuardrailResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetHubAgentGuardrailResponseDataToJSON(value.data),
	};
}
