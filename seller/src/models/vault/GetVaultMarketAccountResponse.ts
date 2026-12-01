import { exists } from '../../runtime.ts';
import { GetVaultMarketAccountResponseAccount, GetVaultMarketAccountResponseAccountFromJSON, GetVaultMarketAccountResponseAccountToJSON } from './GetVaultMarketAccountResponseAccount.ts';
import { GetVaultMarketAccountResponseBalances, GetVaultMarketAccountResponseBalancesFromJSON, GetVaultMarketAccountResponseBalancesToJSON } from './GetVaultMarketAccountResponseBalances.ts';
import { GetVaultMarketAccountResponseGates, GetVaultMarketAccountResponseGatesFromJSON, GetVaultMarketAccountResponseGatesToJSON } from './GetVaultMarketAccountResponseGates.ts';
import { GetVaultMarketAccountResponseIdentity, GetVaultMarketAccountResponseIdentityFromJSON, GetVaultMarketAccountResponseIdentityToJSON } from './GetVaultMarketAccountResponseIdentity.ts';
export interface GetVaultMarketAccountResponse {
	gates: GetVaultMarketAccountResponseGates;
	termsVersion?: string | null;
	identity: GetVaultMarketAccountResponseIdentity;
	idThresholdCents: number;
	account?: GetVaultMarketAccountResponseAccount | null;
	balances?: GetVaultMarketAccountResponseBalances | null;
}
export function GetVaultMarketAccountResponseFromJSON(json: any): GetVaultMarketAccountResponse {
	return GetVaultMarketAccountResponseFromJSONTyped(json, false);
}
export function GetVaultMarketAccountResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAccountResponse {
	if (json == null) return json;
	return {
		'gates': GetVaultMarketAccountResponseGatesFromJSON(json['gates']),
		'termsVersion': json['termsVersion'] ?? undefined,
		'identity': GetVaultMarketAccountResponseIdentityFromJSON(json['identity']),
		'idThresholdCents': json['idThresholdCents'],
		'account': !exists(json, 'account') ? undefined : GetVaultMarketAccountResponseAccountFromJSON(json['account']),
		'balances': !exists(json, 'balances') ? undefined : GetVaultMarketAccountResponseBalancesFromJSON(json['balances']),
	};
}
export function GetVaultMarketAccountResponseToJSON(value?: GetVaultMarketAccountResponse | null): any {
	if (value == null) return value;
	return {
		'gates': GetVaultMarketAccountResponseGatesToJSON(value.gates),
		'termsVersion': value.termsVersion,
		'identity': GetVaultMarketAccountResponseIdentityToJSON(value.identity),
		'idThresholdCents': value.idThresholdCents,
		'account': GetVaultMarketAccountResponseAccountToJSON(value.account),
		'balances': GetVaultMarketAccountResponseBalancesToJSON(value.balances),
	};
}
