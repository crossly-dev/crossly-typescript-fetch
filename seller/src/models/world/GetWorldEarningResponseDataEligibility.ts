export interface GetWorldEarningResponseDataEligibility {
	eligible: boolean;
	adult: boolean;
	identityVerified: boolean;
	payoutAccountReady: boolean;
	countrySupported: boolean;
	/** Where the next payout goes: the creator account, the person's own Connect account, or nowhere yet. */
	destinationKind?: GetWorldEarningResponseDataEligibilityDestinationKindEnum;
	/** What is still needed, in words, in the order to do it. */
	missing: Array<string>;
}
export enum GetWorldEarningResponseDataEligibilityDestinationKindEnum {
	Creator = 'creator',
	OwnConnectFallback = 'own_connect_fallback'
}
export function GetWorldEarningResponseDataEligibilityFromJSON(json: any): GetWorldEarningResponseDataEligibility {
	return GetWorldEarningResponseDataEligibilityFromJSONTyped(json, false);
}
export function GetWorldEarningResponseDataEligibilityFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEarningResponseDataEligibility {
	if (json == null) return json;
	return {
		'eligible': json['eligible'],
		'adult': json['adult'],
		'identityVerified': json['identityVerified'],
		'payoutAccountReady': json['payoutAccountReady'],
		'countrySupported': json['countrySupported'],
		'destinationKind': json['destinationKind'] ?? undefined,
		'missing': json['missing'],
	};
}
export function GetWorldEarningResponseDataEligibilityToJSON(value?: GetWorldEarningResponseDataEligibility | null): any {
	if (value == null) return value;
	return {
		'eligible': value.eligible,
		'adult': value.adult,
		'identityVerified': value.identityVerified,
		'payoutAccountReady': value.payoutAccountReady,
		'countrySupported': value.countrySupported,
		'destinationKind': value.destinationKind,
		'missing': value.missing,
	};
}
