export interface UpdateIntegrationSlackRequest {
	channelId?: string | null;
	notify?: { [key: string]: any; };
}
export function UpdateIntegrationSlackRequestFromJSON(json: any): UpdateIntegrationSlackRequest {
	return UpdateIntegrationSlackRequestFromJSONTyped(json, false);
}
export function UpdateIntegrationSlackRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationSlackRequest {
	if (json == null) return json;
	return {
		'channelId': json['channelId'] ?? undefined,
		'notify': json['notify'] ?? undefined,
	};
}
export function UpdateIntegrationSlackRequestToJSON(value?: UpdateIntegrationSlackRequest | null): any {
	if (value == null) return value;
	return {
		'channelId': value.channelId,
		'notify': value.notify,
	};
}
