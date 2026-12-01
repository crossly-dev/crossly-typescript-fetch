export interface GetProductFeedFetchResponseFetches {
	id: string;
	fetchedAt: string;
	fetcher: GetProductFeedFetchResponseFetchesFetcherEnum;
	fetcherLabel: string;
	userAgent?: string | null;
	/** Short hash: the same value = the same address. */
	client?: string | null;
	format: string;
	status: number;
	servedFrom: string;
	tokenKind: string;
	itemCount?: number | null;
	bytes?: number | null;
	durationMs?: number | null;
}
export enum GetProductFeedFetchResponseFetchesFetcherEnum {
	Google = 'google',
	Other = 'other',
	Tiktok = 'tiktok',
	Meta = 'meta',
	Pinterest = 'pinterest',
	Bing = 'bing',
	Snapchat = 'snapchat',
	FeedReader = 'feed_reader',
	Browser = 'browser'
}
export function GetProductFeedFetchResponseFetchesFromJSON(json: any): GetProductFeedFetchResponseFetches {
	return GetProductFeedFetchResponseFetchesFromJSONTyped(json, false);
}
export function GetProductFeedFetchResponseFetchesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedFetchResponseFetches {
	if (json == null) return json;
	return {
		'id': json['id'],
		'fetchedAt': json['fetchedAt'],
		'fetcher': json['fetcher'],
		'fetcherLabel': json['fetcherLabel'],
		'userAgent': json['userAgent'] ?? undefined,
		'client': json['client'] ?? undefined,
		'format': json['format'],
		'status': json['status'],
		'servedFrom': json['servedFrom'],
		'tokenKind': json['tokenKind'],
		'itemCount': json['itemCount'] ?? undefined,
		'bytes': json['bytes'] ?? undefined,
		'durationMs': json['durationMs'] ?? undefined,
	};
}
export function GetProductFeedFetchResponseFetchesToJSON(value?: GetProductFeedFetchResponseFetches | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'fetchedAt': value.fetchedAt,
		'fetcher': value.fetcher,
		'fetcherLabel': value.fetcherLabel,
		'userAgent': value.userAgent,
		'client': value.client,
		'format': value.format,
		'status': value.status,
		'servedFrom': value.servedFrom,
		'tokenKind': value.tokenKind,
		'itemCount': value.itemCount,
		'bytes': value.bytes,
		'durationMs': value.durationMs,
	};
}
