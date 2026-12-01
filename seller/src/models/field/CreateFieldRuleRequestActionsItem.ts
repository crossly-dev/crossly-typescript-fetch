export interface CreateFieldRuleRequestActionsItem {
	type: string;
	value?: string;
	template?: string;
	separator?: string;
	find?: string;
	replace?: string;
	mode?: CreateFieldRuleRequestActionsItemModeEnum;
	caseSensitive?: boolean;
	pattern?: string;
	group?: number;
	onNoMatch?: CreateFieldRuleRequestActionsItemOnNoMatchEnum;
	entries?: Array<{ [key: string]: any; }>;
	match?: CreateFieldRuleRequestActionsItemMatchEnum;
	/** Used when nothing matched; omit to keep the value as it was. */
	fallback?: string;
	max?: number;
	ellipsis?: boolean;
}
export enum CreateFieldRuleRequestActionsItemModeEnum {
	Literal = 'literal',
	Regex = 'regex',
	Title = 'title',
	Upper = 'upper',
	Lower = 'lower',
	Sentence = 'sentence'
}/**
*/
export enum CreateFieldRuleRequestActionsItemOnNoMatchEnum {
	Clear = 'clear',
	Keep = 'keep'
}/**
*/
export enum CreateFieldRuleRequestActionsItemMatchEnum {
	Substring = 'substring',
	Whole = 'whole'
}
export function CreateFieldRuleRequestActionsItemFromJSON(json: any): CreateFieldRuleRequestActionsItem {
	return CreateFieldRuleRequestActionsItemFromJSONTyped(json, false);
}
export function CreateFieldRuleRequestActionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRuleRequestActionsItem {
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
export function CreateFieldRuleRequestActionsItemToJSON(value?: CreateFieldRuleRequestActionsItem | null): any {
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
