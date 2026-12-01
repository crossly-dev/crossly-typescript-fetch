export interface CreateVaultReceiptTokenConfirmRequest {
	/** The signature the wallet returned, recorded only when it landed. The chain state decides either way. */
	signature?: string;
}
export function CreateVaultReceiptTokenConfirmRequestFromJSON(json: any): CreateVaultReceiptTokenConfirmRequest {
	return CreateVaultReceiptTokenConfirmRequestFromJSONTyped(json, false);
}
export function CreateVaultReceiptTokenConfirmRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultReceiptTokenConfirmRequest {
	if (json == null) return json;
	return {
		'signature': json['signature'] ?? undefined,
	};
}
export function CreateVaultReceiptTokenConfirmRequestToJSON(value?: CreateVaultReceiptTokenConfirmRequest | null): any {
	if (value == null) return value;
	return {
		'signature': value.signature,
	};
}
