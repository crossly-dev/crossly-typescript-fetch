import { CreateVaultReceiptTokenConfirmResponseToken, CreateVaultReceiptTokenConfirmResponseTokenFromJSON, CreateVaultReceiptTokenConfirmResponseTokenToJSON } from './CreateVaultReceiptTokenConfirmResponseToken.ts';
import { GetVaultReceiptTokenResponseEvents, GetVaultReceiptTokenResponseEventsFromJSON, GetVaultReceiptTokenResponseEventsToJSON } from './GetVaultReceiptTokenResponseEvents.ts';
export interface GetVaultReceiptTokenResponse {
	token: CreateVaultReceiptTokenConfirmResponseToken;
	events: Array<GetVaultReceiptTokenResponseEvents>;
}
export function GetVaultReceiptTokenResponseFromJSON(json: any): GetVaultReceiptTokenResponse {
	return GetVaultReceiptTokenResponseFromJSONTyped(json, false);
}
export function GetVaultReceiptTokenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultReceiptTokenResponse {
	if (json == null) return json;
	return {
		'token': CreateVaultReceiptTokenConfirmResponseTokenFromJSON(json['token']),
		'events': ((json['events'] as Array<any>).map(GetVaultReceiptTokenResponseEventsFromJSON)),
	};
}
export function GetVaultReceiptTokenResponseToJSON(value?: GetVaultReceiptTokenResponse | null): any {
	if (value == null) return value;
	return {
		'token': CreateVaultReceiptTokenConfirmResponseTokenToJSON(value.token),
		'events': ((value.events as Array<any>).map(GetVaultReceiptTokenResponseEventsToJSON)),
	};
}
