export interface GetVaultMarketWorldFloorResponseBell {
	/** A key went live in the last VM_FLOOR.bellRingS. */
	ringing: boolean;
	/** The key that rang it (or the next to open). */
	title?: string | null;
	/** The board line for it (ASCII). */
	line?: string | null;
	/** When the ringing key opened (ISO). Clients ring once per value. */
	liveAt?: string | null;
	marketHref?: string | null;
	/** The next key to open, as a board line, when one is scheduled. */
	next?: string | null;
}
export function GetVaultMarketWorldFloorResponseBellFromJSON(json: any): GetVaultMarketWorldFloorResponseBell {
	return GetVaultMarketWorldFloorResponseBellFromJSONTyped(json, false);
}
export function GetVaultMarketWorldFloorResponseBellFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorldFloorResponseBell {
	if (json == null) return json;
	return {
		'ringing': json['ringing'],
		'title': json['title'] ?? undefined,
		'line': json['line'] ?? undefined,
		'liveAt': json['liveAt'] ?? undefined,
		'marketHref': json['marketHref'] ?? undefined,
		'next': json['next'] ?? undefined,
	};
}
export function GetVaultMarketWorldFloorResponseBellToJSON(value?: GetVaultMarketWorldFloorResponseBell | null): any {
	if (value == null) return value;
	return {
		'ringing': value.ringing,
		'title': value.title,
		'line': value.line,
		'liveAt': value.liveAt,
		'marketHref': value.marketHref,
		'next': value.next,
	};
}
