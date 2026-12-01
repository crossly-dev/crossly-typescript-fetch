export interface UpdateStallBookingRequestBooth {
	canopy?: string | null;
	pattern?: string | null;
	lights?: string | null;
	counter?: string | null;
	/** An interactive piece's model key (shared stall-decor.ts isStallPiece); one home_prop copy. */
	piece?: string | null;
}
export function UpdateStallBookingRequestBoothFromJSON(json: any): UpdateStallBookingRequestBooth {
	return UpdateStallBookingRequestBoothFromJSONTyped(json, false);
}
export function UpdateStallBookingRequestBoothFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStallBookingRequestBooth {
	if (json == null) return json;
	return {
		'canopy': json['canopy'] ?? undefined,
		'pattern': json['pattern'] ?? undefined,
		'lights': json['lights'] ?? undefined,
		'counter': json['counter'] ?? undefined,
		'piece': json['piece'] ?? undefined,
	};
}
export function UpdateStallBookingRequestBoothToJSON(value?: UpdateStallBookingRequestBooth | null): any {
	if (value == null) return value;
	return {
		'canopy': value.canopy,
		'pattern': value.pattern,
		'lights': value.lights,
		'counter': value.counter,
		'piece': value.piece,
	};
}
