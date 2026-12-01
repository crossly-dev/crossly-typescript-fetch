import { CreateVaultMarketValuationStatementResponseAccount, CreateVaultMarketValuationStatementResponseAccountFromJSON, CreateVaultMarketValuationStatementResponseAccountToJSON } from './CreateVaultMarketValuationStatementResponseAccount.ts';
import { GetVaultMarketOptionPositionResponsePositions, GetVaultMarketOptionPositionResponsePositionsFromJSON, GetVaultMarketOptionPositionResponsePositionsToJSON } from './GetVaultMarketOptionPositionResponsePositions.ts';
export interface GetVaultMarketOptionPositionResponse {
	account: CreateVaultMarketValuationStatementResponseAccount;
	positions: Array<GetVaultMarketOptionPositionResponsePositions>;
}
export function GetVaultMarketOptionPositionResponseFromJSON(json: any): GetVaultMarketOptionPositionResponse {
	return GetVaultMarketOptionPositionResponseFromJSONTyped(json, false);
}
export function GetVaultMarketOptionPositionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionPositionResponse {
	if (json == null) return json;
	return {
		'account': CreateVaultMarketValuationStatementResponseAccountFromJSON(json['account']),
		'positions': ((json['positions'] as Array<any>).map(GetVaultMarketOptionPositionResponsePositionsFromJSON)),
	};
}
export function GetVaultMarketOptionPositionResponseToJSON(value?: GetVaultMarketOptionPositionResponse | null): any {
	if (value == null) return value;
	return {
		'account': CreateVaultMarketValuationStatementResponseAccountToJSON(value.account),
		'positions': ((value.positions as Array<any>).map(GetVaultMarketOptionPositionResponsePositionsToJSON)),
	};
}
