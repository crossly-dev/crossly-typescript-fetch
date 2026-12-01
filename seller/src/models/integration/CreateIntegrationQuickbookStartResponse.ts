import { CreateIntegrationQuickbookStartResponseData, CreateIntegrationQuickbookStartResponseDataFromJSON, CreateIntegrationQuickbookStartResponseDataToJSON } from './CreateIntegrationQuickbookStartResponseData.ts';
export interface CreateIntegrationQuickbookStartResponse {
	data: CreateIntegrationQuickbookStartResponseData;
}
export function CreateIntegrationQuickbookStartResponseFromJSON(json: any): CreateIntegrationQuickbookStartResponse {
	return CreateIntegrationQuickbookStartResponseFromJSONTyped(json, false);
}
export function CreateIntegrationQuickbookStartResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateIntegrationQuickbookStartResponse {
	if (json == null) return json;
	return {
		'data': CreateIntegrationQuickbookStartResponseDataFromJSON(json['data']),
	};
}
export function CreateIntegrationQuickbookStartResponseToJSON(value?: CreateIntegrationQuickbookStartResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateIntegrationQuickbookStartResponseDataToJSON(value.data),
	};
}
