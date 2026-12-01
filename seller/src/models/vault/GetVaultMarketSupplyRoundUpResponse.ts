import { exists } from '../../runtime.ts';
import { GetVaultMarketSupplyRoundUpResponseRoundUp, GetVaultMarketSupplyRoundUpResponseRoundUpFromJSON, GetVaultMarketSupplyRoundUpResponseRoundUpToJSON } from './GetVaultMarketSupplyRoundUpResponseRoundUp.ts';
export interface GetVaultMarketSupplyRoundUpResponse {
	roundUp?: GetVaultMarketSupplyRoundUpResponseRoundUp | null;
}
export function GetVaultMarketSupplyRoundUpResponseFromJSON(json: any): GetVaultMarketSupplyRoundUpResponse {
	return GetVaultMarketSupplyRoundUpResponseFromJSONTyped(json, false);
}
export function GetVaultMarketSupplyRoundUpResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSupplyRoundUpResponse {
	if (json == null) return json;
	return {
		'roundUp': !exists(json, 'roundUp') ? undefined : GetVaultMarketSupplyRoundUpResponseRoundUpFromJSON(json['roundUp']),
	};
}
export function GetVaultMarketSupplyRoundUpResponseToJSON(value?: GetVaultMarketSupplyRoundUpResponse | null): any {
	if (value == null) return value;
	return {
		'roundUp': GetVaultMarketSupplyRoundUpResponseRoundUpToJSON(value.roundUp),
	};
}
