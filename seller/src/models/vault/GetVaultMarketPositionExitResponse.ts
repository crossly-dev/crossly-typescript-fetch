import { exists } from '../../runtime.ts';
import { GetVaultMarketPositionExitResponseExits, GetVaultMarketPositionExitResponseExitsFromJSON, GetVaultMarketPositionExitResponseExitsToJSON } from './GetVaultMarketPositionExitResponseExits.ts';
export interface GetVaultMarketPositionExitResponse {
	exits?: GetVaultMarketPositionExitResponseExits | null;
}
export function GetVaultMarketPositionExitResponseFromJSON(json: any): GetVaultMarketPositionExitResponse {
	return GetVaultMarketPositionExitResponseFromJSONTyped(json, false);
}
export function GetVaultMarketPositionExitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPositionExitResponse {
	if (json == null) return json;
	return {
		'exits': !exists(json, 'exits') ? undefined : GetVaultMarketPositionExitResponseExitsFromJSON(json['exits']),
	};
}
export function GetVaultMarketPositionExitResponseToJSON(value?: GetVaultMarketPositionExitResponse | null): any {
	if (value == null) return value;
	return {
		'exits': GetVaultMarketPositionExitResponseExitsToJSON(value.exits),
	};
}
