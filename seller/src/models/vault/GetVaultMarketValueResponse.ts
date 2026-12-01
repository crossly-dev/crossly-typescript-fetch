import { GetVaultMarketValueResponseKeys, GetVaultMarketValueResponseKeysFromJSON, GetVaultMarketValueResponseKeysToJSON } from './GetVaultMarketValueResponseKeys.ts';
import { GetVaultMarketValueResponseSku, GetVaultMarketValueResponseSkuFromJSON, GetVaultMarketValueResponseSkuToJSON } from './GetVaultMarketValueResponseSku.ts';
export interface GetVaultMarketValueResponse {
	sku: GetVaultMarketValueResponseSku;
	keys: Array<GetVaultMarketValueResponseKeys>;
}
export function GetVaultMarketValueResponseFromJSON(json: any): GetVaultMarketValueResponse {
	return GetVaultMarketValueResponseFromJSONTyped(json, false);
}
export function GetVaultMarketValueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValueResponse {
	if (json == null) return json;
	return {
		'sku': GetVaultMarketValueResponseSkuFromJSON(json['sku']),
		'keys': ((json['keys'] as Array<any>).map(GetVaultMarketValueResponseKeysFromJSON)),
	};
}
export function GetVaultMarketValueResponseToJSON(value?: GetVaultMarketValueResponse | null): any {
	if (value == null) return value;
	return {
		'sku': GetVaultMarketValueResponseSkuToJSON(value.sku),
		'keys': ((value.keys as Array<any>).map(GetVaultMarketValueResponseKeysToJSON)),
	};
}
