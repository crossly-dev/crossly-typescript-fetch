import { GetAutomationActivityResponseDataCaps, GetAutomationActivityResponseDataCapsFromJSON, GetAutomationActivityResponseDataCapsToJSON } from './GetAutomationActivityResponseDataCaps.ts';
export interface GetAutomationGuardrailUsageResponse {
	data: GetAutomationActivityResponseDataCaps;
}
export function GetAutomationGuardrailUsageResponseFromJSON(json: any): GetAutomationGuardrailUsageResponse {
	return GetAutomationGuardrailUsageResponseFromJSONTyped(json, false);
}
export function GetAutomationGuardrailUsageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationGuardrailUsageResponse {
	if (json == null) return json;
	return {
		'data': GetAutomationActivityResponseDataCapsFromJSON(json['data']),
	};
}
export function GetAutomationGuardrailUsageResponseToJSON(value?: GetAutomationGuardrailUsageResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAutomationActivityResponseDataCapsToJSON(value.data),
	};
}
