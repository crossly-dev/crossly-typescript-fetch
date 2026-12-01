export interface UpdateFieldRuleRequestActionsItem {
	type: string;
	value?: string;
	template?: string;
	separator?: string;
	find?: string;
	replace?: string;
	mode?: UpdateFieldRuleRequestActionsItemModeEnum;
	caseSensitive?: boolean;
	pattern?: string;
	group?: number;
	onNoMatch?: UpdateFieldRuleRequestActionsItemOnNoMatchEnum;
	entries?: Array<{ [key: string]: any; }>;
	match?: UpdateFieldRuleRequestActionsItemMatchEnum;
	/** Used when nothing matched; omit to keep the value as it was. */
	fallback?: string;
	max?: number;
	ellipsis?: boolean;
}
export enum UpdateFieldRuleRequestActionsItemModeEnum {
	Literal = 'literal',
	Regex = 'regex',
	Title = 'title',
	Upper = 'upper',
	Lower = 'lower',
	Sentence = 'sentence'
}/**
*/
export enum UpdateFieldRuleRequestActionsItemOnNoMatchEnum {
	Clear = 'clear',
	Keep = 'keep'
}/**
*/
export enum UpdateFieldRuleRequestActionsItemMatchEnum {
	Substring = 'substring',
	Whole = 'whole'
}
export function UpdateFieldRuleRequestActionsItemFromJSON(json: any): UpdateFieldRuleRequestActionsItem {
	return UpdateFieldRuleRequestActionsItemFromJSONTyped(json, false);
}
export function UpdateFieldRuleRequestActionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFieldRuleRequestActionsItem {
	if (json == null) return json;
	return {
		'type': json['type'],
		'value': json['value'] ?? undefined,
		'template': json['template'] ?? undefined,
		'separator': json['separator'] ?? undefined,
		'find': json['find'] ?? undefined,
		'replace': json['replace'] ?? undefined,
		'mode': json['mode'] ?? undefined,
		'caseSensitive': json['caseSensitive'] ?? undefined,
		'pattern': json['pattern'] ?? undefined,
		'group': json['group'] ?? undefined,
		'onNoMatch': json['onNoMatch'] ?? undefined,
		'entries': json['entries'] ?? undefined,
		'match': json['match'] ?? undefined,
		'fallback': json['fallback'] ?? undefined,
		'max': json['max'] ?? undefined,
		'ellipsis': json['ellipsis'] ?? undefined,
	};
}
export function UpdateFieldRuleRequestActionsItemToJSON(value?: UpdateFieldRuleRequestActionsItem | null): any {
	if (value == null) return value;
	return {
		'type': value.type,
		'value': value.value,
		'template': value.template,
		'separator': value.separator,
		'find': value.find,
		'replace': value.replace,
		'mode': value.mode,
		'caseSensitive': value.caseSensitive,
		'pattern': value.pattern,
		'group': value.group,
		'onNoMatch': value.onNoMatch,
		'entries': value.entries,
		'match': value.match,
		'fallback': value.fallback,
		'max': value.max,
		'ellipsis': value.ellipsis,
	};
}
