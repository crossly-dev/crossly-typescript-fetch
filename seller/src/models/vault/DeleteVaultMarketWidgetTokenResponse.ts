export interface DeleteVaultMarketWidgetTokenResponse {
	revoked: number;
}
export function DeleteVaultMarketWidgetTokenResponseFromJSON(json: any): DeleteVaultMarketWidgetTokenResponse {
	return DeleteVaultMarketWidgetTokenResponseFromJSONTyped(json, false);
}
export function DeleteVaultMarketWidgetTokenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteVaultMarketWidgetTokenResponse {
	if (json == null) return json;
	return {
		'revoked': json['revoked'],
	};
}
export function DeleteVaultMarketWidgetTokenResponseToJSON(value?: DeleteVaultMarketWidgetTokenResponse | null): any {
	if (value == null) return value;
	return {
		'revoked': value.revoked,
	};
}
