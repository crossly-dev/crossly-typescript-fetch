export interface CreateOrderPlatformLabelQuoteResponse {
	data: { [key: string]: any; };
	meta?: { [key: string]: any; } | null;
	presentation?: { [key: string]: any; } | null;
	traceId?: string | null;
}
export function CreateOrderPlatformLabelQuoteResponseFromJSON(json: any): CreateOrderPlatformLabelQuoteResponse {
	return CreateOrderPlatformLabelQuoteResponseFromJSONTyped(json, false);
}
export function CreateOrderPlatformLabelQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPlatformLabelQuoteResponse {
	if (json == null) return json;
	return {
		'data': json['data'],
		'meta': json['meta'] ?? undefined,
		'presentation': json['presentation'] ?? undefined,
		'traceId': json['trace_id'] ?? undefined,
	};
}
export function CreateOrderPlatformLabelQuoteResponseToJSON(value?: CreateOrderPlatformLabelQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': value.data,
		'meta': value.meta,
		'presentation': value.presentation,
		'trace_id': value.traceId,
	};
}
