export interface CreateCbxAdCreditPurchaseRequest {
	/** The signature of the CBX transfer you sent to our revenue wallet. */
	txSig: string;
}
export function CreateCbxAdCreditPurchaseRequestFromJSON(json: any): CreateCbxAdCreditPurchaseRequest {
	return CreateCbxAdCreditPurchaseRequestFromJSONTyped(json, false);
}
export function CreateCbxAdCreditPurchaseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAdCreditPurchaseRequest {
	if (json == null) return json;
	return {
		'txSig': json['txSig'],
	};
}
export function CreateCbxAdCreditPurchaseRequestToJSON(value?: CreateCbxAdCreditPurchaseRequest | null): any {
	if (value == null) return value;
	return {
		'txSig': value.txSig,
	};
}
