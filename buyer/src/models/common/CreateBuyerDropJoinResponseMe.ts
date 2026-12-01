export interface CreateBuyerDropJoinResponseMe {
	entryId?: string | null;
	joinedAt?: string | null;
	inLine: boolean;
	/** 1-based place in the line (cosmetic: it does not change the odds). */
	place?: number | null;
	drawRank?: number | null;
	outcome?: CreateBuyerDropJoinResponseMeOutcomeEnum;
	holdExpiresAt?: string | null;
	checkoutPath?: string | null;
	/** While a winner's hold is live: the listing to put in the cart from the world (via drop:<id>). */
	listingSlug?: string | null;
	eligible: boolean;
	/** Why not, when not: 'sign_in' | 'verified_only'. */
	ineligibleReason?: string | null;
}
export enum CreateBuyerDropJoinResponseMeOutcomeEnum {
	Expired = 'expired',
	Won = 'won',
	Waitlist = 'waitlist',
	Claimed = 'claimed'
}
export function CreateBuyerDropJoinResponseMeFromJSON(json: any): CreateBuyerDropJoinResponseMe {
	return CreateBuyerDropJoinResponseMeFromJSONTyped(json, false);
}
export function CreateBuyerDropJoinResponseMeFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerDropJoinResponseMe {
	if (json == null) return json;
	return {
		'entryId': json['entryId'] ?? undefined,
		'joinedAt': json['joinedAt'] ?? undefined,
		'inLine': json['inLine'],
		'place': json['place'] ?? undefined,
		'drawRank': json['drawRank'] ?? undefined,
		'outcome': json['outcome'] ?? undefined,
		'holdExpiresAt': json['holdExpiresAt'] ?? undefined,
		'checkoutPath': json['checkoutPath'] ?? undefined,
		'listingSlug': json['listingSlug'] ?? undefined,
		'eligible': json['eligible'],
		'ineligibleReason': json['ineligibleReason'] ?? undefined,
	};
}
export function CreateBuyerDropJoinResponseMeToJSON(value?: CreateBuyerDropJoinResponseMe | null): any {
	if (value == null) return value;
	return {
		'entryId': value.entryId,
		'joinedAt': value.joinedAt,
		'inLine': value.inLine,
		'place': value.place,
		'drawRank': value.drawRank,
		'outcome': value.outcome,
		'holdExpiresAt': value.holdExpiresAt,
		'checkoutPath': value.checkoutPath,
		'listingSlug': value.listingSlug,
		'eligible': value.eligible,
		'ineligibleReason': value.ineligibleReason,
	};
}
