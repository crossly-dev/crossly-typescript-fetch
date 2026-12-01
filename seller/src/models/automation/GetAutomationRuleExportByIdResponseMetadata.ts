/** Community-library metadata. Server ignores; UI may render. */
export interface GetAutomationRuleExportByIdResponseMetadata {
	author?: string | null;
	sourceUrl?: string | null;
	tags?: Array<string> | null;
}
export function GetAutomationRuleExportByIdResponseMetadataFromJSON(json: any): GetAutomationRuleExportByIdResponseMetadata {
	return GetAutomationRuleExportByIdResponseMetadataFromJSONTyped(json, false);
}
export function GetAutomationRuleExportByIdResponseMetadataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationRuleExportByIdResponseMetadata {
	if (json == null) return json;
	return {
		'author': json['author'] ?? undefined,
		'sourceUrl': json['sourceUrl'] ?? undefined,
		'tags': json['tags'] ?? undefined,
	};
}
export function GetAutomationRuleExportByIdResponseMetadataToJSON(value?: GetAutomationRuleExportByIdResponseMetadata | null): any {
	if (value == null) return value;
	return {
		'author': value.author,
		'sourceUrl': value.sourceUrl,
		'tags': value.tags,
	};
}
