export interface CreateStallBookResponseBookingBooth {
	canopy?: string | null;
	/** A PREMIUM awning pattern; `plain` (free) defers to the booking's awning pattern. */
	pattern?: string | null;
	lights?: string | null;
	counter?: string | null;
	/** An interactive piece's model key (interactivePieceFor), standing beside the cart. */
	piece?: string | null;
	/** The sign's paint (STALL_SIGN_PAINTS): its board and its letters. Free. */
	paint?: string | null;
	/** The sign's typeface (sign-lettering.ts SIGN_FONTS): the letters are built in it. Free. */
	font?: string | null;
	/** The booth's lighting preset (STALL_MOODS): a light under the canopy on the counter. Free. */
	mood?: string | null;
}
export function CreateStallBookResponseBookingBoothFromJSON(json: any): CreateStallBookResponseBookingBooth {
	return CreateStallBookResponseBookingBoothFromJSONTyped(json, false);
}
export function CreateStallBookResponseBookingBoothFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStallBookResponseBookingBooth {
	if (json == null) return json;
	return {
		'canopy': json['canopy'] ?? undefined,
		'pattern': json['pattern'] ?? undefined,
		'lights': json['lights'] ?? undefined,
		'counter': json['counter'] ?? undefined,
		'piece': json['piece'] ?? undefined,
		'paint': json['paint'] ?? undefined,
		'font': json['font'] ?? undefined,
		'mood': json['mood'] ?? undefined,
	};
}
export function CreateStallBookResponseBookingBoothToJSON(value?: CreateStallBookResponseBookingBooth | null): any {
	if (value == null) return value;
	return {
		'canopy': value.canopy,
		'pattern': value.pattern,
		'lights': value.lights,
		'counter': value.counter,
		'piece': value.piece,
		'paint': value.paint,
		'font': value.font,
		'mood': value.mood,
	};
}
