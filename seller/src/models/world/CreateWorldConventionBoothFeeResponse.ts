export interface CreateWorldConventionBoothFeeResponse {
	paid: boolean;
	paidCents: number;
	paymentRef?: string | null;
	organiserCents?: number;
}
export function CreateWorldConventionBoothFeeResponseFromJSON(json: any): CreateWorldConventionBoothFeeResponse {
	return CreateWorldConventionBoothFeeResponseFromJSONTyped(json, false);
}
export function CreateWorldConventionBoothFeeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionBoothFeeResponse {
	if (json == null) return json;
	return {
		'paid': json['paid'],
		'paidCents': json['paidCents'],
		'paymentRef': json['paymentRef'] ?? undefined,
		'organiserCents': json['organiserCents'] ?? undefined,
	};
}
export function CreateWorldConventionBoothFeeResponseToJSON(value?: CreateWorldConventionBoothFeeResponse | null): any {
	if (value == null) return value;
	return {
		'paid': value.paid,
		'paidCents': value.paidCents,
		'paymentRef': value.paymentRef,
		'organiserCents': value.organiserCents,
	};
}
