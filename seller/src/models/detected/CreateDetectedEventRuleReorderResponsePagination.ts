export interface CreateDetectedEventRuleReorderResponsePagination {
	limit: number;
	/** Pass back as `?cursor=` for the next page; null when this was the last. */
	nextCursor?: string | null;
	hasMore: boolean;
}
export function CreateDetectedEventRuleReorderResponsePaginationFromJSON(json: any): CreateDetectedEventRuleReorderResponsePagination {
	return CreateDetectedEventRuleReorderResponsePaginationFromJSONTyped(json, false);
}
export function CreateDetectedEventRuleReorderResponsePaginationFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleReorderResponsePagination {
	if (json == null) return json;
	return {
		'limit': json['limit'],
		'nextCursor': json['nextCursor'] ?? undefined,
		'hasMore': json['hasMore'],
	};
}
export function CreateDetectedEventRuleReorderResponsePaginationToJSON(value?: CreateDetectedEventRuleReorderResponsePagination | null): any {
	if (value == null) return value;
	return {
		'limit': value.limit,
		'nextCursor': value.nextCursor,
		'hasMore': value.hasMore,
	};
}
