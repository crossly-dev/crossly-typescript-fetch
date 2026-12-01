/**
 * NULL for a cosmetic. See the module docblock — "not a purchase
 * claim" and "an unproven purchase claim" are different answers.
 */
export interface GetWorldAvatarLoadoutResponseDataWornMark {
	verified: boolean;
	verdict: GetWorldAvatarLoadoutResponseDataWornMarkVerdictEnum;
	/** ISO-8601. "Owned since March" is the badge. */
	purchasedAt?: string | null;
	matchedIdentifier?: string | null;
	/**
	 * Always 'crossly' when verified — the scope limit, rendered rather
	 * than implied away.
	 */
	sourcePlatform?: string | null;
}
export enum GetWorldAvatarLoadoutResponseDataWornMarkVerdictEnum {
	Verified = 'verified',
	Revoked = 'revoked',
	NoReceipt = 'no_receipt',
	NoIdentifier = 'no_identifier'
}
export function GetWorldAvatarLoadoutResponseDataWornMarkFromJSON(json: any): GetWorldAvatarLoadoutResponseDataWornMark {
	return GetWorldAvatarLoadoutResponseDataWornMarkFromJSONTyped(json, false);
}
export function GetWorldAvatarLoadoutResponseDataWornMarkFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarLoadoutResponseDataWornMark {
	if (json == null) return json;
	return {
		'verified': json['verified'],
		'verdict': json['verdict'],
		'purchasedAt': json['purchasedAt'] ?? undefined,
		'matchedIdentifier': json['matchedIdentifier'] ?? undefined,
		'sourcePlatform': json['sourcePlatform'] ?? undefined,
	};
}
export function GetWorldAvatarLoadoutResponseDataWornMarkToJSON(value?: GetWorldAvatarLoadoutResponseDataWornMark | null): any {
	if (value == null) return value;
	return {
		'verified': value.verified,
		'verdict': value.verdict,
		'purchasedAt': value.purchasedAt,
		'matchedIdentifier': value.matchedIdentifier,
		'sourcePlatform': value.sourcePlatform,
	};
}
