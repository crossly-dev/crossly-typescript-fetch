export interface CreateCbxWalletPaymentQuoteRequest {
	/** The buyer's wallet. They will sign; no prior registration needed. */
	payerAddress: string;
	valueCents: number;
}
export function CreateCbxWalletPaymentQuoteRequestFromJSON(json: any): CreateCbxWalletPaymentQuoteRequest {
	return CreateCbxWalletPaymentQuoteRequestFromJSONTyped(json, false);
}
export function CreateCbxWalletPaymentQuoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletPaymentQuoteRequest {
	if (json == null) return json;
	return {
		'payerAddress': json['payerAddress'],
		'valueCents': json['valueCents'],
	};
}
export function CreateCbxWalletPaymentQuoteRequestToJSON(value?: CreateCbxWalletPaymentQuoteRequest | null): any {
	if (value == null) return value;
	return {
		'payerAddress': value.payerAddress,
		'valueCents': value.valueCents,
	};
}
