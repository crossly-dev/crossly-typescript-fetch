export interface CreateOrderBulkMessageRequest {
	orderIds: Array<string>;
	/** The message as typed; {buyer} {item} {price} {tracking} are filled per order. */
	body?: string;
	/** A saved reply (canned response) id instead of a body. */
	templateId?: string;
	subject?: string;
}
export function CreateOrderBulkMessageRequestFromJSON(json: any): CreateOrderBulkMessageRequest {
	return CreateOrderBulkMessageRequestFromJSONTyped(json, false);
}
export function CreateOrderBulkMessageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkMessageRequest {
	if (json == null) return json;
	return {
		'orderIds': json['orderIds'],
		'body': json['body'] ?? undefined,
		'templateId': json['templateId'] ?? undefined,
		'subject': json['subject'] ?? undefined,
	};
}
export function CreateOrderBulkMessageRequestToJSON(value?: CreateOrderBulkMessageRequest | null): any {
	if (value == null) return value;
	return {
		'orderIds': value.orderIds,
		'body': value.body,
		'templateId': value.templateId,
		'subject': value.subject,
	};
}
