export interface CreateOrderMessageRequest {
	body: string;
	subject?: string;
}
export function CreateOrderMessageRequestFromJSON(json: any): CreateOrderMessageRequest {
	return CreateOrderMessageRequestFromJSONTyped(json, false);
}
export function CreateOrderMessageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderMessageRequest {
	if (json == null) return json;
	return {
		'body': json['body'],
		'subject': json['subject'] ?? undefined,
	};
}
export function CreateOrderMessageRequestToJSON(value?: CreateOrderMessageRequest | null): any {
	if (value == null) return value;
	return {
		'body': value.body,
		'subject': value.subject,
	};
}
