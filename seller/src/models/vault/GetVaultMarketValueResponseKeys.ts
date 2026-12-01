import { GetVaultMarketValueResponseKeysInstantExit, GetVaultMarketValueResponseKeysInstantExitFromJSON, GetVaultMarketValueResponseKeysInstantExitToJSON } from './GetVaultMarketValueResponseKeysInstantExit.ts';
import { GetVaultMarketValueResponseKeysMark, GetVaultMarketValueResponseKeysMarkFromJSON, GetVaultMarketValueResponseKeysMarkToJSON } from './GetVaultMarketValueResponseKeysMark.ts';
export interface GetVaultMarketValueResponseKeys {
	bookKey: string;
	variantId: string;
	variantLabel?: string | null;
	condition: string;
	gradeKey?: string | null;
	mark: GetVaultMarketValueResponseKeysMark;
	trades: number;
	vaultUnits: number;
	instantExit: GetVaultMarketValueResponseKeysInstantExit;
	depositable: boolean;
}
export function GetVaultMarketValueResponseKeysFromJSON(json: any): GetVaultMarketValueResponseKeys {
	return GetVaultMarketValueResponseKeysFromJSONTyped(json, false);
}
export function GetVaultMarketValueResponseKeysFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValueResponseKeys {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'variantId': json['variantId'],
		'variantLabel': json['variantLabel'] ?? undefined,
		'condition': json['condition'],
		'gradeKey': json['gradeKey'] ?? undefined,
		'mark': GetVaultMarketValueResponseKeysMarkFromJSON(json['mark']),
		'trades': json['trades'],
		'vaultUnits': json['vaultUnits'],
		'instantExit': GetVaultMarketValueResponseKeysInstantExitFromJSON(json['instantExit']),
		'depositable': json['depositable'],
	};
}
export function GetVaultMarketValueResponseKeysToJSON(value?: GetVaultMarketValueResponseKeys | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'variantId': value.variantId,
		'variantLabel': value.variantLabel,
		'condition': value.condition,
		'gradeKey': value.gradeKey,
		'mark': GetVaultMarketValueResponseKeysMarkToJSON(value.mark),
		'trades': value.trades,
		'vaultUnits': value.vaultUnits,
		'instantExit': GetVaultMarketValueResponseKeysInstantExitToJSON(value.instantExit),
		'depositable': value.depositable,
	};
}
