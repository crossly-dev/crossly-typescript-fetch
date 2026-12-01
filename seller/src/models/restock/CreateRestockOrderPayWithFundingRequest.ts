export interface CreateRestockOrderPayWithFundingRequest {
	/** The APR the seller was shown (POST /funding/draws/quote); a rate that moved since refuses. */
	acceptedAprBps: number;
	/** The supplier's invoice reference: needed when the supplier has no Crossly account. */
	invoiceRef?: string | null;
	invoiceUrl?: string | null;
}
export function CreateRestockOrderPayWithFundingRequestFromJSON(json: any): CreateRestockOrderPayWithFundingRequest {
	return CreateRestockOrderPayWithFundingRequestFromJSONTyped(json, false);
}
export function CreateRestockOrderPayWithFundingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderPayWithFundingRequest {
	if (json == null) return json;
	return {
		'acceptedAprBps': json['acceptedAprBps'],
		'invoiceRef': json['invoiceRef'] ?? undefined,
		'invoiceUrl': json['invoiceUrl'] ?? undefined,
	};
}
export function CreateRestockOrderPayWithFundingRequestToJSON(value?: CreateRestockOrderPayWithFundingRequest | null): any {
	if (value == null) return value;
	return {
		'acceptedAprBps': value.acceptedAprBps,
		'invoiceRef': value.invoiceRef,
		'invoiceUrl': value.invoiceUrl,
	};
}
