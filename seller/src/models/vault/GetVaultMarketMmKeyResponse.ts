import { exists } from '../../runtime.ts';
import { GetVaultMarketMmKeyResponseDmm, GetVaultMarketMmKeyResponseDmmFromJSON, GetVaultMarketMmKeyResponseDmmToJSON } from './GetVaultMarketMmKeyResponseDmm.ts';
export interface GetVaultMarketMmKeyResponse {
	bookKey: string;
	dmm?: GetVaultMarketMmKeyResponseDmm | null;
	lpCount: number;
}
export function GetVaultMarketMmKeyResponseFromJSON(json: any): GetVaultMarketMmKeyResponse {
	return GetVaultMarketMmKeyResponseFromJSONTyped(json, false);
}
export function GetVaultMarketMmKeyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMmKeyResponse {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'dmm': !exists(json, 'dmm') ? undefined : GetVaultMarketMmKeyResponseDmmFromJSON(json['dmm']),
		'lpCount': json['lpCount'],
	};
}
export function GetVaultMarketMmKeyResponseToJSON(value?: GetVaultMarketMmKeyResponse | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'dmm': GetVaultMarketMmKeyResponseDmmToJSON(value.dmm),
		'lpCount': value.lpCount,
	};
}
