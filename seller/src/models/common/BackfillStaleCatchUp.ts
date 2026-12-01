/** Guard 2/3 loosening: act on backfill events; act on a stale catch-up as written. */
export interface BackfillStaleCatchUp {
	backfill?: boolean | null;
	staleCatchUp?: boolean | null;
}
export function BackfillStaleCatchUpFromJSON(json: any): BackfillStaleCatchUp {
	return BackfillStaleCatchUpFromJSONTyped(json, false);
}
export function BackfillStaleCatchUpFromJSONTyped(json: any, ignoreDiscriminator: boolean): BackfillStaleCatchUp {
	if (json == null) return json;
	return {
		'backfill': json['backfill'] ?? undefined,
		'staleCatchUp': json['staleCatchUp'] ?? undefined,
	};
}
export function BackfillStaleCatchUpToJSON(value?: BackfillStaleCatchUp | null): any {
	if (value == null) return value;
	return {
		'backfill': value.backfill,
		'staleCatchUp': value.staleCatchUp,
	};
}
