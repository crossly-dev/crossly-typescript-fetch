import { IdStatusResponse, IdStatusResponseFromJSON, IdStatusResponseToJSON } from '../common/IdStatusResponse.ts';
export interface CreateVaultMarketDepositResponse {
	vaultItem: IdStatusResponse;
}
export function CreateVaultMarketDepositResponseFromJSON(json: any): CreateVaultMarketDepositResponse {
	return CreateVaultMarketDepositResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketDepositResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketDepositResponse {
	if (json == null) return json;
	return {
		'vaultItem': IdStatusResponseFromJSON(json['vaultItem']),
	};
}
export function CreateVaultMarketDepositResponseToJSON(value?: CreateVaultMarketDepositResponse | null): any {
	if (value == null) return value;
	return {
		'vaultItem': IdStatusResponseToJSON(value.vaultItem),
	};
}
