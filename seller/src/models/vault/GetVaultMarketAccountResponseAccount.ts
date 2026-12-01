import { exists } from '../../runtime.ts';
export interface GetVaultMarketAccountResponseAccount {
	maxOpenPositions: number;
	maxShortUnitsPerKey: number;
	status: string;
	termsVersion?: string | null;
	termsAcceptedAt?: Date | null;
}
export function GetVaultMarketAccountResponseAccountFromJSON(json: any): GetVaultMarketAccountResponseAccount {
	return GetVaultMarketAccountResponseAccountFromJSONTyped(json, false);
}
export function GetVaultMarketAccountResponseAccountFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAccountResponseAccount {
	if (json == null) return json;
	return {
		'maxOpenPositions': json['maxOpenPositions'],
		'maxShortUnitsPerKey': json['maxShortUnitsPerKey'],
		'status': json['status'],
		'termsVersion': json['termsVersion'] ?? undefined,
		'termsAcceptedAt': !exists(json, 'termsAcceptedAt') ? undefined : (json['termsAcceptedAt'] === null ? null : new Date(json['termsAcceptedAt'])),
	};
}
export function GetVaultMarketAccountResponseAccountToJSON(value?: GetVaultMarketAccountResponseAccount | null): any {
	if (value == null) return value;
	return {
		'maxOpenPositions': value.maxOpenPositions,
		'maxShortUnitsPerKey': value.maxShortUnitsPerKey,
		'status': value.status,
		'termsVersion': value.termsVersion,
		'termsAcceptedAt': value.termsAcceptedAt === undefined ? undefined : (value.termsAcceptedAt === null ? null : value.termsAcceptedAt.toISOString()),
	};
}
