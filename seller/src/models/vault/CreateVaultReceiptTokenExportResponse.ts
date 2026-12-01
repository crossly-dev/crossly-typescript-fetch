import { CreateVaultReceiptTokenConfirmResponseToken, CreateVaultReceiptTokenConfirmResponseTokenFromJSON, CreateVaultReceiptTokenConfirmResponseTokenToJSON } from './CreateVaultReceiptTokenConfirmResponseToken.ts';
export interface CreateVaultReceiptTokenExportResponse {
	token: CreateVaultReceiptTokenConfirmResponseToken;
	transactionBase64: string;
	recentBlockhash: string;
	lastValidBlockHeight: number;
	rentLamports: number;
}
export function CreateVaultReceiptTokenExportResponseFromJSON(json: any): CreateVaultReceiptTokenExportResponse {
	return CreateVaultReceiptTokenExportResponseFromJSONTyped(json, false);
}
export function CreateVaultReceiptTokenExportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultReceiptTokenExportResponse {
	if (json == null) return json;
	return {
		'token': CreateVaultReceiptTokenConfirmResponseTokenFromJSON(json['token']),
		'transactionBase64': json['transactionBase64'],
		'recentBlockhash': json['recentBlockhash'],
		'lastValidBlockHeight': json['lastValidBlockHeight'],
		'rentLamports': json['rentLamports'],
	};
}
export function CreateVaultReceiptTokenExportResponseToJSON(value?: CreateVaultReceiptTokenExportResponse | null): any {
	if (value == null) return value;
	return {
		'token': CreateVaultReceiptTokenConfirmResponseTokenToJSON(value.token),
		'transactionBase64': value.transactionBase64,
		'recentBlockhash': value.recentBlockhash,
		'lastValidBlockHeight': value.lastValidBlockHeight,
		'rentLamports': value.rentLamports,
	};
}
