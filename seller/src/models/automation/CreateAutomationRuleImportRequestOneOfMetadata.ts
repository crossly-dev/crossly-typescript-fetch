/** Community-library metadata. Server ignores; UI may render. */
export interface CreateAutomationRuleImportRequestOneOfMetadata {
	author?: string;
	sourceUrl?: string;
	tags?: Array<string>;
}
export function CreateAutomationRuleImportRequestOneOfMetadataFromJSON(json: any): CreateAutomationRuleImportRequestOneOfMetadata {
	return CreateAutomationRuleImportRequestOneOfMetadataFromJSONTyped(json, false);
}
export function CreateAutomationRuleImportRequestOneOfMetadataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationRuleImportRequestOneOfMetadata {
	if (json == null) return json;
	return {
		'author': json['author'] ?? undefined,
		'sourceUrl': json['sourceUrl'] ?? undefined,
		'tags': json['tags'] ?? undefined,
	};
}
export function CreateAutomationRuleImportRequestOneOfMetadataToJSON(value?: CreateAutomationRuleImportRequestOneOfMetadata | null): any {
	if (value == null) return value;
	return {
		'author': value.author,
		'sourceUrl': value.sourceUrl,
		'tags': value.tags,
	};
}
