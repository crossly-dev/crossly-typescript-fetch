export interface CreateListingWordCheckResponseDataResults {
	platform: string;
	blocked: boolean;
	/** The first block hit, in words, or null when nothing blocks. */
	reason?: string | null;
	hits: Array<{ [key: string]: any; }>;
}
export function CreateListingWordCheckResponseDataResultsFromJSON(json: any): CreateListingWordCheckResponseDataResults {
	return CreateListingWordCheckResponseDataResultsFromJSONTyped(json, false);
}
export function CreateListingWordCheckResponseDataResultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingWordCheckResponseDataResults {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'blocked': json['blocked'],
		'reason': json['reason'] ?? undefined,
		'hits': json['hits'],
	};
}
export function CreateListingWordCheckResponseDataResultsToJSON(value?: CreateListingWordCheckResponseDataResults | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'blocked': value.blocked,
		'reason': value.reason,
		'hits': value.hits,
	};
}
