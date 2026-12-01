export interface CreateOrderOrderChatRequest {
	body: string;
}
export function CreateOrderOrderChatRequestFromJSON(json: any): CreateOrderOrderChatRequest {
	return CreateOrderOrderChatRequestFromJSONTyped(json, false);
}
export function CreateOrderOrderChatRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderOrderChatRequest {
	if (json == null) return json;
	return {
		'body': json['body'],
	};
}
export function CreateOrderOrderChatRequestToJSON(value?: CreateOrderOrderChatRequest | null): any {
	if (value == null) return value;
	return {
		'body': value.body,
	};
}
