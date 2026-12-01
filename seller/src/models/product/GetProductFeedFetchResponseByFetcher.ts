export interface GetProductFeedFetchResponseByFetcher {
	fetcher: GetProductFeedFetchResponseByFetcherFetcherEnum;
	label: string;
	count: number;
	lastAt: string;
}
export enum GetProductFeedFetchResponseByFetcherFetcherEnum {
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
export function GetProductFeedFetchResponseByFetcherFromJSON(json: any): GetProductFeedFetchResponseByFetcher {
	return GetProductFeedFetchResponseByFetcherFromJSONTyped(json, false);
}
export function GetProductFeedFetchResponseByFetcherFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedFetchResponseByFetcher {
	if (json == null) return json;
	return {
		'fetcher': json['fetcher'],
		'label': json['label'],
		'count': json['count'],
		'lastAt': json['lastAt'],
	};
}
export function GetProductFeedFetchResponseByFetcherToJSON(value?: GetProductFeedFetchResponseByFetcher | null): any {
	if (value == null) return value;
	return {
		'fetcher': value.fetcher,
		'label': value.label,
		'count': value.count,
		'lastAt': value.lastAt,
	};
}
