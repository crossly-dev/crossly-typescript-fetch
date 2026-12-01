import { GetVaultMarketLendingElectionResponseEffect, GetVaultMarketLendingElectionResponseEffectFromJSON, GetVaultMarketLendingElectionResponseEffectToJSON } from './GetVaultMarketLendingElectionResponseEffect.ts';
export interface GetVaultMarketLendingElectionResponse {
	returnInKind: boolean;
	allowTerm: boolean;
	updatedAt: string;
	effect: GetVaultMarketLendingElectionResponseEffect;
	appliesTo: string;
}
export function GetVaultMarketLendingElectionResponseFromJSON(json: any): GetVaultMarketLendingElectionResponse {
	return GetVaultMarketLendingElectionResponseFromJSONTyped(json, false);
}
export function GetVaultMarketLendingElectionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLendingElectionResponse {
	if (json == null) return json;
	return {
		'returnInKind': json['returnInKind'],
		'allowTerm': json['allowTerm'],
		'updatedAt': json['updatedAt'],
		'effect': GetVaultMarketLendingElectionResponseEffectFromJSON(json['effect']),
		'appliesTo': json['appliesTo'],
	};
}
export function GetVaultMarketLendingElectionResponseToJSON(value?: GetVaultMarketLendingElectionResponse | null): any {
	if (value == null) return value;
	return {
		'returnInKind': value.returnInKind,
		'allowTerm': value.allowTerm,
		'updatedAt': value.updatedAt,
		'effect': GetVaultMarketLendingElectionResponseEffectToJSON(value.effect),
		'appliesTo': value.appliesTo,
	};
}
