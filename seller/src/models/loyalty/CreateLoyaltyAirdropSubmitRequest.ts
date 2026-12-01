export interface CreateLoyaltyAirdropSubmitRequest {
	txHash?: string;
	signatures?: Array<string>;
}
export function CreateLoyaltyAirdropSubmitRequestFromJSON(json: any): CreateLoyaltyAirdropSubmitRequest {
	return CreateLoyaltyAirdropSubmitRequestFromJSONTyped(json, false);
}
export function CreateLoyaltyAirdropSubmitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLoyaltyAirdropSubmitRequest {
	if (json == null) return json;
	return {
		'txHash': json['txHash'] ?? undefined,
		'signatures': json['signatures'] ?? undefined,
	};
}
export function CreateLoyaltyAirdropSubmitRequestToJSON(value?: CreateLoyaltyAirdropSubmitRequest | null): any {
	if (value == null) return value;
	return {
		'txHash': value.txHash,
		'signatures': value.signatures,
	};
}
