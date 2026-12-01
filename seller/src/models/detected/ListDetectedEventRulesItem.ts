import { exists } from '../../runtime.ts';
import { BackfillStaleCatchUp, BackfillStaleCatchUpFromJSON, BackfillStaleCatchUpToJSON } from '../common/BackfillStaleCatchUp.ts';
import { CreateDetectedEventRuleReorderResponseDataCandidatePool, CreateDetectedEventRuleReorderResponseDataCandidatePoolFromJSON, CreateDetectedEventRuleReorderResponseDataCandidatePoolToJSON } from './CreateDetectedEventRuleReorderResponseDataCandidatePool.ts';
import { CreateDetectedEventRuleReorderResponseDataFilter, CreateDetectedEventRuleReorderResponseDataFilterFromJSON, CreateDetectedEventRuleReorderResponseDataFilterToJSON } from './CreateDetectedEventRuleReorderResponseDataFilter.ts';
import { ListDetectedEventRulesItemElseItem, ListDetectedEventRulesItemElseItemFromJSON, ListDetectedEventRulesItemElseItemToJSON } from './ListDetectedEventRulesItemElseItem.ts';
import { ListDetectedEventRulesItemTarget, ListDetectedEventRulesItemTargetFromJSON, ListDetectedEventRulesItemTargetToJSON } from './ListDetectedEventRulesItemTarget.ts';
import { ListDetectedEventRulesItemThenItem, ListDetectedEventRulesItemThenItemFromJSON, ListDetectedEventRulesItemThenItemToJSON } from './ListDetectedEventRulesItemThenItem.ts';
export interface ListDetectedEventRulesItem {
	id: string;
	name: string;
	enabled: boolean;
	order: number;
	filter: CreateDetectedEventRuleReorderResponseDataFilter;
	then: Array<ListDetectedEventRulesItemThenItem>;
	_else?: Array<ListDetectedEventRulesItemElseItem> | null;
	_continue?: boolean | null;
	/** Guard 1 grant: destructive actions may run on a similarity match / fuzzy correlation / bare email. */
	allowWeakEvidence?: boolean | null;
	loosen?: BackfillStaleCatchUp | null;
	target?: ListDetectedEventRulesItemTarget | null;
	candidatePool?: CreateDetectedEventRuleReorderResponseDataCandidatePool | null;
	source?: ListDetectedEventRulesItemSourceEnum;
	/** Default rules: the default this rule restores on "reset". */
	defaultKey?: string | null;
	/** Client-owned passthrough (the grid's `meta.grid` split state); stored with the rule, ignored by the resolver. */
	meta?: { [key: string]: any; } | null;
}
export enum ListDetectedEventRulesItemSourceEnum {
	Default = 'default',
	Legacy = 'legacy',
	Seller = 'seller'
}
export function ListDetectedEventRulesItemFromJSON(json: any): ListDetectedEventRulesItem {
	return ListDetectedEventRulesItemFromJSONTyped(json, false);
}
export function ListDetectedEventRulesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventRulesItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'enabled': json['enabled'],
		'order': json['order'],
		'filter': CreateDetectedEventRuleReorderResponseDataFilterFromJSON(json['filter']),
		'then': ((json['then'] as Array<any>).map(ListDetectedEventRulesItemThenItemFromJSON)),
		'_else': !exists(json, 'else') ? undefined : (json['else'] === null ? null : (json['else'] as Array<any>).map(ListDetectedEventRulesItemElseItemFromJSON)),
		'_continue': json['continue'] ?? undefined,
		'allowWeakEvidence': json['allowWeakEvidence'] ?? undefined,
		'loosen': !exists(json, 'loosen') ? undefined : BackfillStaleCatchUpFromJSON(json['loosen']),
		'target': !exists(json, 'target') ? undefined : ListDetectedEventRulesItemTargetFromJSON(json['target']),
		'candidatePool': !exists(json, 'candidatePool') ? undefined : CreateDetectedEventRuleReorderResponseDataCandidatePoolFromJSON(json['candidatePool']),
		'source': json['source'] ?? undefined,
		'defaultKey': json['defaultKey'] ?? undefined,
		'meta': json['meta'] ?? undefined,
	};
}
export function ListDetectedEventRulesItemToJSON(value?: ListDetectedEventRulesItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'enabled': value.enabled,
		'order': value.order,
		'filter': CreateDetectedEventRuleReorderResponseDataFilterToJSON(value.filter),
		'then': ((value.then as Array<any>).map(ListDetectedEventRulesItemThenItemToJSON)),
		'else': value._else === undefined ? undefined : (value._else === null ? null : (value._else as Array<any>).map(ListDetectedEventRulesItemElseItemToJSON)),
		'continue': value._continue,
		'allowWeakEvidence': value.allowWeakEvidence,
		'loosen': BackfillStaleCatchUpToJSON(value.loosen),
		'target': ListDetectedEventRulesItemTargetToJSON(value.target),
		'candidatePool': CreateDetectedEventRuleReorderResponseDataCandidatePoolToJSON(value.candidatePool),
		'source': value.source,
		'defaultKey': value.defaultKey,
		'meta': value.meta,
	};
}
