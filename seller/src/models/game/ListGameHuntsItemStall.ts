/** Set when the tokens are at a pop-up stall on that street (the booking), not in a boutique. */
export interface ListGameHuntsItemStall {
	bookingId: string;
}
export function ListGameHuntsItemStallFromJSON(json: any): ListGameHuntsItemStall {
	return ListGameHuntsItemStallFromJSONTyped(json, false);
}
export function ListGameHuntsItemStallFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGameHuntsItemStall {
	if (json == null) return json;
	return {
		'bookingId': json['bookingId'],
	};
}
export function ListGameHuntsItemStallToJSON(value?: ListGameHuntsItemStall | null): any {
	if (value == null) return value;
	return {
		'bookingId': value.bookingId,
	};
}
