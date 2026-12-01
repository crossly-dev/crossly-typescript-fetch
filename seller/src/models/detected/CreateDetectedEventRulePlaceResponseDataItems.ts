export interface CreateDetectedEventRulePlaceResponseDataItems {
	id: string;
	name: string;
	enabled: boolean;
	order: number;
	filter: { [key: string]: any; };
	then: Array<any>;
	_else?: Array<any> | null;
	_continue?: boolean | null;
	/** Guard 1 grant: destructive actions may run on a similarity match / fuzzy correlation / bare email. */
	allowWeakEvidence?: boolean | null;
	/** Guard 2/3 loosening: act on backfill events; act on a stale catch-up as written. */
	loosen?: { [key: string]: any; } | null;
	candidatePool?: { [key: string]: any; } | null;
	source?: CreateDetectedEventRulePlaceResponseDataItemsSourceEnum;
	/** Default rules: the default this rule restores on "reset". */
	defaultKey?: string | null;
	/** Client-owned passthrough (the grid's `meta.grid` split state); stored with the rule, ignored by the resolver. */
	meta?: { [key: string]: any; } | null;
}
export enum CreateDetectedEventRulePlaceResponseDataItemsSourceEnum {
	Default = 'default',
	Legacy = 'legacy',
	Seller = 'seller'
}
export function CreateDetectedEventRulePlaceResponseDataItemsFromJSON(json: any): CreateDetectedEventRulePlaceResponseDataItems {
	return CreateDetectedEventRulePlaceResponseDataItemsFromJSONTyped(json, false);
}
export function CreateDetectedEventRulePlaceResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRulePlaceResponseDataItems {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'enabled': json['enabled'],
		'order': json['order'],
		'filter': json['filter'],
		'then': json['then'],
		'_else': json['else'] ?? undefined,
		'_continue': json['continue'] ?? undefined,
		'allowWeakEvidence': json['allowWeakEvidence'] ?? undefined,
		'loosen': json['loosen'] ?? undefined,
		'candidatePool': json['candidatePool'] ?? undefined,
		'source': json['source'] ?? undefined,
		'defaultKey': json['defaultKey'] ?? undefined,
		'meta': json['meta'] ?? undefined,
	};
}
export function CreateDetectedEventRulePlaceResponseDataItemsToJSON(value?: CreateDetectedEventRulePlaceResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'enabled': value.enabled,
		'order': value.order,
		'filter': value.filter,
		'then': value.then,
		'else': value._else,
		'continue': value._continue,
		'allowWeakEvidence': value.allowWeakEvidence,
		'loosen': value.loosen,
		'candidatePool': value.candidatePool,
		'source': value.source,
		'defaultKey': value.defaultKey,
		'meta': value.meta,
	};
}
