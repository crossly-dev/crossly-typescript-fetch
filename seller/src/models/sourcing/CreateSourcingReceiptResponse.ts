export interface CreateSourcingReceiptResponse {
	ok: boolean;
	count: number;
	loggedAt: string;
	sourcingLogRef: string;
}
export function CreateSourcingReceiptResponseFromJSON(json: any): CreateSourcingReceiptResponse {
	return CreateSourcingReceiptResponseFromJSONTyped(json, false);
}
export function CreateSourcingReceiptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSourcingReceiptResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'count': json['count'],
		'loggedAt': json['loggedAt'],
		'sourcingLogRef': json['sourcingLogRef'],
	};
}
export function CreateSourcingReceiptResponseToJSON(value?: CreateSourcingReceiptResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'count': value.count,
		'loggedAt': value.loggedAt,
		'sourcingLogRef': value.sourcingLogRef,
	};
}
