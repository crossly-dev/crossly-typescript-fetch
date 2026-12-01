export interface GetLiveStreamAnalyticResponseDataTimeline {
	kind: GetLiveStreamAnalyticResponseDataTimelineKindEnum;
	at: string;
	/** Seconds since the show started. */
	offsetSeconds: number;
	platformListingId?: string | null;
	title?: string | null;
	/** auction: the closing (or current) bid; sale: what the buyer paid. */
	amountCents?: number | null;
	/** pin: seconds pinned; auction: its length. */
	durationSeconds?: number | null;
}
export enum GetLiveStreamAnalyticResponseDataTimelineKindEnum {
	Sale = 'sale',
	Auction = 'auction',
	Pin = 'pin'
}
export function GetLiveStreamAnalyticResponseDataTimelineFromJSON(json: any): GetLiveStreamAnalyticResponseDataTimeline {
	return GetLiveStreamAnalyticResponseDataTimelineFromJSONTyped(json, false);
}
export function GetLiveStreamAnalyticResponseDataTimelineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamAnalyticResponseDataTimeline {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'at': json['at'],
		'offsetSeconds': json['offsetSeconds'],
		'platformListingId': json['platformListingId'] ?? undefined,
		'title': json['title'] ?? undefined,
		'amountCents': json['amountCents'] ?? undefined,
		'durationSeconds': json['durationSeconds'] ?? undefined,
	};
}
export function GetLiveStreamAnalyticResponseDataTimelineToJSON(value?: GetLiveStreamAnalyticResponseDataTimeline | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'at': value.at,
		'offsetSeconds': value.offsetSeconds,
		'platformListingId': value.platformListingId,
		'title': value.title,
		'amountCents': value.amountCents,
		'durationSeconds': value.durationSeconds,
	};
}
