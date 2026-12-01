export interface CreateFundingRepayRequest {
	amountCents: number;
	idempotencyKey: string;
	source?: CreateFundingRepayRequestSourceEnum;
}
export enum CreateFundingRepayRequestSourceEnum {
	Card = 'card',
	Cbx = 'cbx',
	Balance = 'balance',
	Checkout = 'checkout'
}
export function CreateFundingRepayRequestFromJSON(json: any): CreateFundingRepayRequest {
	return CreateFundingRepayRequestFromJSONTyped(json, false);
}
export function CreateFundingRepayRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingRepayRequest {
	if (json == null) return json;
	return {
		'amountCents': json['amountCents'],
		'idempotencyKey': json['idempotencyKey'],
		'source': json['source'] ?? undefined,
	};
}
export function CreateFundingRepayRequestToJSON(value?: CreateFundingRepayRequest | null): any {
	if (value == null) return value;
	return {
		'amountCents': value.amountCents,
		'idempotencyKey': value.idempotencyKey,
		'source': value.source,
	};
}
