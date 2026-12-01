import { CreateVaultReceiptTokenConfirmResponseToken, CreateVaultReceiptTokenConfirmResponseTokenFromJSON, CreateVaultReceiptTokenConfirmResponseTokenToJSON } from './CreateVaultReceiptTokenConfirmResponseToken.ts';
export interface CreateVaultReceiptTokenConfirmResponse {
	token: CreateVaultReceiptTokenConfirmResponseToken;
	confirmed: boolean;
}
export function CreateVaultReceiptTokenConfirmResponseFromJSON(json: any): CreateVaultReceiptTokenConfirmResponse {
	return CreateVaultReceiptTokenConfirmResponseFromJSONTyped(json, false);
}
export function CreateVaultReceiptTokenConfirmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultReceiptTokenConfirmResponse {
	if (json == null) return json;
	return {
		'token': CreateVaultReceiptTokenConfirmResponseTokenFromJSON(json['token']),
		'confirmed': json['confirmed'],
	};
}
export function CreateVaultReceiptTokenConfirmResponseToJSON(value?: CreateVaultReceiptTokenConfirmResponse | null): any {
	if (value == null) return value;
	return {
		'token': CreateVaultReceiptTokenConfirmResponseTokenToJSON(value.token),
		'confirmed': value.confirmed,
	};
}
