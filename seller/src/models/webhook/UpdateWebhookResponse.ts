import { UpdateWebhookResponseWebhook, UpdateWebhookResponseWebhookFromJSON, UpdateWebhookResponseWebhookToJSON } from './UpdateWebhookResponseWebhook.ts';
export interface UpdateWebhookResponse {
	webhook: UpdateWebhookResponseWebhook;
}
export function UpdateWebhookResponseFromJSON(json: any): UpdateWebhookResponse {
	return UpdateWebhookResponseFromJSONTyped(json, false);
}
export function UpdateWebhookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWebhookResponse {
	if (json == null) return json;
	return {
		'webhook': UpdateWebhookResponseWebhookFromJSON(json['webhook']),
	};
}
export function UpdateWebhookResponseToJSON(value?: UpdateWebhookResponse | null): any {
	if (value == null) return value;
	return {
		'webhook': UpdateWebhookResponseWebhookToJSON(value.webhook),
	};
}
