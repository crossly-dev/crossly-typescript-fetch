import { CreateWorkflowWebhookRotateResponseData, CreateWorkflowWebhookRotateResponseDataFromJSON, CreateWorkflowWebhookRotateResponseDataToJSON } from './CreateWorkflowWebhookRotateResponseData.ts';
export interface CreateWorkflowWebhookRotateResponse {
	data: CreateWorkflowWebhookRotateResponseData;
}
export function CreateWorkflowWebhookRotateResponseFromJSON(json: any): CreateWorkflowWebhookRotateResponse {
	return CreateWorkflowWebhookRotateResponseFromJSONTyped(json, false);
}
export function CreateWorkflowWebhookRotateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowWebhookRotateResponse {
	if (json == null) return json;
	return {
		'data': CreateWorkflowWebhookRotateResponseDataFromJSON(json['data']),
	};
}
export function CreateWorkflowWebhookRotateResponseToJSON(value?: CreateWorkflowWebhookRotateResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorkflowWebhookRotateResponseDataToJSON(value.data),
	};
}
