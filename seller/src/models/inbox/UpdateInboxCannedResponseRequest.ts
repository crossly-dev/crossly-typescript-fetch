export interface UpdateInboxCannedResponseRequest {
	name?: string;
	body?: string;
}
export function UpdateInboxCannedResponseRequestFromJSON(json: any): UpdateInboxCannedResponseRequest {
	return UpdateInboxCannedResponseRequestFromJSONTyped(json, false);
}
export function UpdateInboxCannedResponseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInboxCannedResponseRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'body': json['body'] ?? undefined,
	};
}
export function UpdateInboxCannedResponseRequestToJSON(value?: UpdateInboxCannedResponseRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'body': value.body,
	};
}
