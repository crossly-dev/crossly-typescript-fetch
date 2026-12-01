export interface CreateOrderBulkMessageResponseResults {
	orderId: string;
	ok: boolean;
	/** How it went: the order's channel, the existing conversation, or handed to the managing app. */
	via?: CreateOrderBulkMessageResponseResultsViaEnum;
	error?: string | null;
	code?: string | null;
}
export enum CreateOrderBulkMessageResponseResultsViaEnum {
	Order = 'order',
	Relay = 'relay',
	Conversation = 'conversation'
}
export function CreateOrderBulkMessageResponseResultsFromJSON(json: any): CreateOrderBulkMessageResponseResults {
	return CreateOrderBulkMessageResponseResultsFromJSONTyped(json, false);
}
export function CreateOrderBulkMessageResponseResultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkMessageResponseResults {
	if (json == null) return json;
	return {
		'orderId': json['orderId'],
		'ok': json['ok'],
		'via': json['via'] ?? undefined,
		'error': json['error'] ?? undefined,
		'code': json['code'] ?? undefined,
	};
}
export function CreateOrderBulkMessageResponseResultsToJSON(value?: CreateOrderBulkMessageResponseResults | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'ok': value.ok,
		'via': value.via,
		'error': value.error,
		'code': value.code,
	};
}
