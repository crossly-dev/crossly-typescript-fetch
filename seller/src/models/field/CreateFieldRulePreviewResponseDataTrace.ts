export interface CreateFieldRulePreviewResponseDataTrace {
	ruleId: string;
	name: string;
	/** "title" | "description" | "attribute:brand" | "item_specific:Department". */
	field: string;
	status: CreateFieldRulePreviewResponseDataTraceStatusEnum;
	before?: string | null;
	after?: string | null;
	errors?: Array<string> | null;
}
export enum CreateFieldRulePreviewResponseDataTraceStatusEnum {
	Applied = 'applied',
	NoMatch = 'no_match',
	Overridden = 'overridden',
	Disabled = 'disabled',
	Unchanged = 'unchanged'
}
export function CreateFieldRulePreviewResponseDataTraceFromJSON(json: any): CreateFieldRulePreviewResponseDataTrace {
	return CreateFieldRulePreviewResponseDataTraceFromJSONTyped(json, false);
}
export function CreateFieldRulePreviewResponseDataTraceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRulePreviewResponseDataTrace {
	if (json == null) return json;
	return {
		'ruleId': json['ruleId'],
		'name': json['name'],
		'field': json['field'],
		'status': json['status'],
		'before': json['before'] ?? undefined,
		'after': json['after'] ?? undefined,
		'errors': json['errors'] ?? undefined,
	};
}
export function CreateFieldRulePreviewResponseDataTraceToJSON(value?: CreateFieldRulePreviewResponseDataTrace | null): any {
	if (value == null) return value;
	return {
		'ruleId': value.ruleId,
		'name': value.name,
		'field': value.field,
		'status': value.status,
		'before': value.before,
		'after': value.after,
		'errors': value.errors,
	};
}
