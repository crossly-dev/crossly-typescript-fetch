export interface CreateWorldExperiencePlaceAssistantResponseDataChecked {
	index: number;
	summary: string;
	issues: Array<string>;
	lint: Array<{ [key: string]: any; }>;
	diff?: Array<{ [key: string]: any; }> | null;
}
export function CreateWorldExperiencePlaceAssistantResponseDataCheckedFromJSON(json: any): CreateWorldExperiencePlaceAssistantResponseDataChecked {
	return CreateWorldExperiencePlaceAssistantResponseDataCheckedFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceAssistantResponseDataCheckedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceAssistantResponseDataChecked {
	if (json == null) return json;
	return {
		'index': json['index'],
		'summary': json['summary'],
		'issues': json['issues'],
		'lint': json['lint'],
		'diff': json['diff'] ?? undefined,
	};
}
export function CreateWorldExperiencePlaceAssistantResponseDataCheckedToJSON(value?: CreateWorldExperiencePlaceAssistantResponseDataChecked | null): any {
	if (value == null) return value;
	return {
		'index': value.index,
		'summary': value.summary,
		'issues': value.issues,
		'lint': value.lint,
		'diff': value.diff,
	};
}
