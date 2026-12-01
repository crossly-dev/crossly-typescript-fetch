export interface CreateVaultMarketOptionRfqAcceptResponse {
	rfqId: string;
	responseId: string;
	filledMilli: number;
	priceCents: number;
	orderId: string;
}
export function CreateVaultMarketOptionRfqAcceptResponseFromJSON(json: any): CreateVaultMarketOptionRfqAcceptResponse {
	return CreateVaultMarketOptionRfqAcceptResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionRfqAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionRfqAcceptResponse {
	if (json == null) return json;
	return {
		'rfqId': json['rfqId'],
		'responseId': json['responseId'],
		'filledMilli': json['filledMilli'],
		'priceCents': json['priceCents'],
		'orderId': json['orderId'],
	};
}
export function CreateVaultMarketOptionRfqAcceptResponseToJSON(value?: CreateVaultMarketOptionRfqAcceptResponse | null): any {
	if (value == null) return value;
	return {
		'rfqId': value.rfqId,
		'responseId': value.responseId,
		'filledMilli': value.filledMilli,
		'priceCents': value.priceCents,
		'orderId': value.orderId,
	};
}
