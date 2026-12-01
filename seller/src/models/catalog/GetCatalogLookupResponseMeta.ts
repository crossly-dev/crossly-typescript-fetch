export interface GetCatalogLookupResponseMeta {
	count: number;
	/** Cheapest first, and capped — say so rather than let a caller infer this is everything Crossly holds. */
	truncatedAt: number;
	identifiersAccepted: number;
}
export function GetCatalogLookupResponseMetaFromJSON(json: any): GetCatalogLookupResponseMeta {
	return GetCatalogLookupResponseMetaFromJSONTyped(json, false);
}
export function GetCatalogLookupResponseMetaFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCatalogLookupResponseMeta {
	if (json == null) return json;
	return {
		'count': json['count'],
		'truncatedAt': json['truncatedAt'],
		'identifiersAccepted': json['identifiersAccepted'],
	};
}
export function GetCatalogLookupResponseMetaToJSON(value?: GetCatalogLookupResponseMeta | null): any {
	if (value == null) return value;
	return {
		'count': value.count,
		'truncatedAt': value.truncatedAt,
		'identifiersAccepted': value.identifiersAccepted,
	};
}
