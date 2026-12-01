export interface CreatePayoutPayoutRequest {
	method: CreatePayoutPayoutRequestMethodEnum;
	amountCents?: number;
	destination?: string;
	idempotencyKey?: string;
}
export enum CreatePayoutPayoutRequestMethodEnum {
	Instant = 'instant',
	Standard = 'standard'
}
export function CreatePayoutPayoutRequestFromJSON(json: any): CreatePayoutPayoutRequest {
	return CreatePayoutPayoutRequestFromJSONTyped(json, false);
}
export function CreatePayoutPayoutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePayoutPayoutRequest {
	if (json == null) return json;
	return {
		'method': json['method'],
		'amountCents': json['amountCents'] ?? undefined,
		'destination': json['destination'] ?? undefined,
		'idempotencyKey': json['idempotencyKey'] ?? undefined,
	};
}
export function CreatePayoutPayoutRequestToJSON(value?: CreatePayoutPayoutRequest | null): any {
	if (value == null) return value;
	return {
		'method': value.method,
		'amountCents': value.amountCents,
		'destination': value.destination,
		'idempotencyKey': value.idempotencyKey,
	};
}
