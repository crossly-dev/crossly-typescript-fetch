export interface UpdateInboxCannedResponseOrderRequest {
	ids: Array<string>;
}
export function UpdateInboxCannedResponseOrderRequestFromJSON(json: any): UpdateInboxCannedResponseOrderRequest {
	return UpdateInboxCannedResponseOrderRequestFromJSONTyped(json, false);
}
export function UpdateInboxCannedResponseOrderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInboxCannedResponseOrderRequest {
	if (json == null) return json;
	return {
		'ids': json['ids'],
	};
}
export function UpdateInboxCannedResponseOrderRequestToJSON(value?: UpdateInboxCannedResponseOrderRequest | null): any {
	if (value == null) return value;
	return {
		'ids': value.ids,
	};
}
