export interface CreateDetectedEventRuleRequest {
	name: string;
	enabled?: boolean;
	/** Evaluation position, lowest first; omit on create to auto-place. */
	order?: number;
	/** { kinds: DetectedEventKind[], platforms?, accounts?, apps?, tags?, itemIds? } */
	filter: { [key: string]: any; };
	/** Condition AST: { and } | { or } | { not } | { const } | { field, op, value? } */
	when?: { [key: string]: any; };
	/** Actions: { type, params? } */
	then: Array<{ [key: string]: any; }>;
	_else?: Array<{ [key: string]: any; }>;
	_continue?: boolean;
	allowWeakEvidence?: boolean;
	loosen?: { [key: string]: any; };
	target?: { [key: string]: any; };
	candidatePool?: { [key: string]: any; };
	/** Client-owned data stored with the rule as is (ignored by evaluation). */
	meta?: { [key: string]: any; };
}
export function CreateDetectedEventRuleRequestFromJSON(json: any): CreateDetectedEventRuleRequest {
	return CreateDetectedEventRuleRequestFromJSONTyped(json, false);
}
export function CreateDetectedEventRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'enabled': json['enabled'] ?? undefined,
		'order': json['order'] ?? undefined,
		'filter': json['filter'],
		'when': json['when'] ?? undefined,
		'then': json['then'],
		'_else': json['else'] ?? undefined,
		'_continue': json['continue'] ?? undefined,
		'allowWeakEvidence': json['allowWeakEvidence'] ?? undefined,
		'loosen': json['loosen'] ?? undefined,
		'target': json['target'] ?? undefined,
		'candidatePool': json['candidatePool'] ?? undefined,
		'meta': json['meta'] ?? undefined,
	};
}
export function CreateDetectedEventRuleRequestToJSON(value?: CreateDetectedEventRuleRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'enabled': value.enabled,
		'order': value.order,
		'filter': value.filter,
		'when': value.when,
		'then': value.then,
		'else': value._else,
		'continue': value._continue,
		'allowWeakEvidence': value.allowWeakEvidence,
		'loosen': value.loosen,
		'target': value.target,
		'candidatePool': value.candidatePool,
		'meta': value.meta,
	};
}
