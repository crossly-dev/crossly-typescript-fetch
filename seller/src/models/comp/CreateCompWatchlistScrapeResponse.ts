export interface CreateCompWatchlistScrapeResponse {
	scraped: number;
	_new: number;
	matched: number;
}
export function CreateCompWatchlistScrapeResponseFromJSON(json: any): CreateCompWatchlistScrapeResponse {
	return CreateCompWatchlistScrapeResponseFromJSONTyped(json, false);
}
export function CreateCompWatchlistScrapeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCompWatchlistScrapeResponse {
	if (json == null) return json;
	return {
		'scraped': json['scraped'],
		'_new': json['new'],
		'matched': json['matched'],
	};
}
export function CreateCompWatchlistScrapeResponseToJSON(value?: CreateCompWatchlistScrapeResponse | null): any {
	if (value == null) return value;
	return {
		'scraped': value.scraped,
		'new': value._new,
		'matched': value.matched,
	};
}
