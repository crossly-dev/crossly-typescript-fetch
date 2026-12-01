export interface DeleteVaultMarketWidgetTokenByIdResponse {
	id: string;
	revoked: boolean;
}
export function DeleteVaultMarketWidgetTokenByIdResponseFromJSON(json: any): DeleteVaultMarketWidgetTokenByIdResponse {
	return DeleteVaultMarketWidgetTokenByIdResponseFromJSONTyped(json, false);
}
export function DeleteVaultMarketWidgetTokenByIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteVaultMarketWidgetTokenByIdResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'revoked': json['revoked'],
	};
}
export function DeleteVaultMarketWidgetTokenByIdResponseToJSON(value?: DeleteVaultMarketWidgetTokenByIdResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'revoked': value.revoked,
	};
}
