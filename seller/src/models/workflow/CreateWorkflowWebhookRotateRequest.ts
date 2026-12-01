export interface CreateWorkflowWebhookRotateRequest {
	/** Also issue an HMAC signing secret for the calls. */
	withSecret?: boolean;
}
export function CreateWorkflowWebhookRotateRequestFromJSON(json: any): CreateWorkflowWebhookRotateRequest {
	return CreateWorkflowWebhookRotateRequestFromJSONTyped(json, false);
}
export function CreateWorkflowWebhookRotateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowWebhookRotateRequest {
	if (json == null) return json;
	return {
		'withSecret': json['withSecret'] ?? undefined,
	};
}
export function CreateWorkflowWebhookRotateRequestToJSON(value?: CreateWorkflowWebhookRotateRequest | null): any {
	if (value == null) return value;
	return {
		'withSecret': value.withSecret,
	};
}
