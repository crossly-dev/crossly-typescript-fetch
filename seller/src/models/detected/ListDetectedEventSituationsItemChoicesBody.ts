export interface ListDetectedEventSituationsItemChoicesBody {
	then: Array<any>;
	filter: { [key: string]: any; };
	_continue?: boolean | null;
	_else?: Array<any> | null;
	/** Guard 1 grant: destructive actions may run on a similarity match / fuzzy correlation / bare email. */
	allowWeakEvidence?: boolean | null;
	/** Guard 2/3 loosening: act on backfill events; act on a stale catch-up as written. */
	loosen?: { [key: string]: any; } | null;
	candidatePool?: { [key: string]: any; } | null;
	enabled?: boolean | null;
}
export function ListDetectedEventSituationsItemChoicesBodyFromJSON(json: any): ListDetectedEventSituationsItemChoicesBody {
	return ListDetectedEventSituationsItemChoicesBodyFromJSONTyped(json, false);
}
export function ListDetectedEventSituationsItemChoicesBodyFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventSituationsItemChoicesBody {
	if (json == null) return json;
	return {
		'then': json['then'],
		'filter': json['filter'],
		'_continue': json['continue'] ?? undefined,
		'_else': json['else'] ?? undefined,
		'allowWeakEvidence': json['allowWeakEvidence'] ?? undefined,
		'loosen': json['loosen'] ?? undefined,
		'candidatePool': json['candidatePool'] ?? undefined,
		'enabled': json['enabled'] ?? undefined,
	};
}
export function ListDetectedEventSituationsItemChoicesBodyToJSON(value?: ListDetectedEventSituationsItemChoicesBody | null): any {
	if (value == null) return value;
	return {
		'then': value.then,
		'filter': value.filter,
		'continue': value._continue,
		'else': value._else,
		'allowWeakEvidence': value.allowWeakEvidence,
		'loosen': value.loosen,
		'candidatePool': value.candidatePool,
		'enabled': value.enabled,
	};
}
