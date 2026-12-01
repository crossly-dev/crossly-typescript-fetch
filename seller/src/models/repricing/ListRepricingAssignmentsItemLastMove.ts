/** The newest price this assignment changed. */
export interface ListRepricingAssignmentsItemLastMove {
	eventId: string;
	listingId?: string | null;
	platform?: string | null;
	oldPriceCents?: number | null;
	newPriceCents?: number | null;
	at: string;
}
export function ListRepricingAssignmentsItemLastMoveFromJSON(json: any): ListRepricingAssignmentsItemLastMove {
	return ListRepricingAssignmentsItemLastMoveFromJSONTyped(json, false);
}
export function ListRepricingAssignmentsItemLastMoveFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRepricingAssignmentsItemLastMove {
	if (json == null) return json;
	return {
		'eventId': json['eventId'],
		'listingId': json['listingId'] ?? undefined,
		'platform': json['platform'] ?? undefined,
		'oldPriceCents': json['oldPriceCents'] ?? undefined,
		'newPriceCents': json['newPriceCents'] ?? undefined,
		'at': json['at'],
	};
}
export function ListRepricingAssignmentsItemLastMoveToJSON(value?: ListRepricingAssignmentsItemLastMove | null): any {
	if (value == null) return value;
	return {
		'eventId': value.eventId,
		'listingId': value.listingId,
		'platform': value.platform,
		'oldPriceCents': value.oldPriceCents,
		'newPriceCents': value.newPriceCents,
		'at': value.at,
	};
}
