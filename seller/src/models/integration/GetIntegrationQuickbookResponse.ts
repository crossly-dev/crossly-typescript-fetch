import { GetIntegrationQuickbookResponseData, GetIntegrationQuickbookResponseDataFromJSON, GetIntegrationQuickbookResponseDataToJSON } from './GetIntegrationQuickbookResponseData.ts';
export interface GetIntegrationQuickbookResponse {
	data: GetIntegrationQuickbookResponseData;
}
export function GetIntegrationQuickbookResponseFromJSON(json: any): GetIntegrationQuickbookResponse {
	return GetIntegrationQuickbookResponseFromJSONTyped(json, false);
}
export function GetIntegrationQuickbookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationQuickbookResponse {
	if (json == null) return json;
	return {
		'data': GetIntegrationQuickbookResponseDataFromJSON(json['data']),
	};
}
export function GetIntegrationQuickbookResponseToJSON(value?: GetIntegrationQuickbookResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetIntegrationQuickbookResponseDataToJSON(value.data),
	};
}
