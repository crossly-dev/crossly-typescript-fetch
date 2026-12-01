/** The store the feed is built for and its domain. */
export interface GetProductFeedReportResponseStore {
	id?: string | null;
	name?: string | null;
	domain?: string | null;
	url: string;
}
export function GetProductFeedReportResponseStoreFromJSON(json: any): GetProductFeedReportResponseStore {
	return GetProductFeedReportResponseStoreFromJSONTyped(json, false);
}
export function GetProductFeedReportResponseStoreFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedReportResponseStore {
	if (json == null) return json;
	return {
		'id': json['id'] ?? undefined,
		'name': json['name'] ?? undefined,
		'domain': json['domain'] ?? undefined,
		'url': json['url'],
	};
}
export function GetProductFeedReportResponseStoreToJSON(value?: GetProductFeedReportResponseStore | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'domain': value.domain,
		'url': value.url,
	};
}
