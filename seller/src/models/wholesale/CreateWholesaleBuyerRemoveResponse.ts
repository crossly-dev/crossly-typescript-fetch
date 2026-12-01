import { DeleteVaultMarketWidgetTokenResponse, DeleteVaultMarketWidgetTokenResponseFromJSON, DeleteVaultMarketWidgetTokenResponseToJSON } from '../vault/DeleteVaultMarketWidgetTokenResponse.ts';
export interface CreateWholesaleBuyerRemoveResponse {
	data: DeleteVaultMarketWidgetTokenResponse;
}
export function CreateWholesaleBuyerRemoveResponseFromJSON(json: any): CreateWholesaleBuyerRemoveResponse {
	return CreateWholesaleBuyerRemoveResponseFromJSONTyped(json, false);
}
export function CreateWholesaleBuyerRemoveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleBuyerRemoveResponse {
	if (json == null) return json;
	return {
		'data': DeleteVaultMarketWidgetTokenResponseFromJSON(json['data']),
	};
}
export function CreateWholesaleBuyerRemoveResponseToJSON(value?: CreateWholesaleBuyerRemoveResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteVaultMarketWidgetTokenResponseToJSON(value.data),
	};
}
