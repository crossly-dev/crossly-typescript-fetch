export interface UpdateLookbookDesignRequest {
	document: any | null;
	baseVersion?: number | null;
}
export function UpdateLookbookDesignRequestFromJSON(json: any): UpdateLookbookDesignRequest {
	return UpdateLookbookDesignRequestFromJSONTyped(json, false);
}
export function UpdateLookbookDesignRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLookbookDesignRequest {
	if (json == null) return json;
	return {
		'document': json['document'],
		'baseVersion': json['baseVersion'] ?? undefined,
	};
}
export function UpdateLookbookDesignRequestToJSON(value?: UpdateLookbookDesignRequest | null): any {
	if (value == null) return value;
	return {
		'document': value.document,
		'baseVersion': value.baseVersion,
	};
}
