import { CreateVaultReceiptTokenConfirmResponseToken, CreateVaultReceiptTokenConfirmResponseTokenFromJSON, CreateVaultReceiptTokenConfirmResponseTokenToJSON } from './CreateVaultReceiptTokenConfirmResponseToken.ts';
export interface CreateVaultReceiptTokenRedeemConfirmResponse {
	token: CreateVaultReceiptTokenConfirmResponseToken;
	redeemed: boolean;
}
export function CreateVaultReceiptTokenRedeemConfirmResponseFromJSON(json: any): CreateVaultReceiptTokenRedeemConfirmResponse {
	return CreateVaultReceiptTokenRedeemConfirmResponseFromJSONTyped(json, false);
}
export function CreateVaultReceiptTokenRedeemConfirmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultReceiptTokenRedeemConfirmResponse {
	if (json == null) return json;
	return {
		'token': CreateVaultReceiptTokenConfirmResponseTokenFromJSON(json['token']),
		'redeemed': json['redeemed'],
	};
}
export function CreateVaultReceiptTokenRedeemConfirmResponseToJSON(value?: CreateVaultReceiptTokenRedeemConfirmResponse | null): any {
	if (value == null) return value;
	return {
		'token': CreateVaultReceiptTokenConfirmResponseTokenToJSON(value.token),
		'redeemed': value.redeemed,
	};
}
