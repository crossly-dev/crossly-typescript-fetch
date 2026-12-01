import { exists } from '../../runtime.ts';
import { ListRepricingAssignmentsItemLastMove, ListRepricingAssignmentsItemLastMoveFromJSON, ListRepricingAssignmentsItemLastMoveToJSON } from './ListRepricingAssignmentsItemLastMove.ts';
import { ListRepricingAssignmentsItemScope, ListRepricingAssignmentsItemScopeFromJSON, ListRepricingAssignmentsItemScopeToJSON } from './ListRepricingAssignmentsItemScope.ts';
export interface ListRepricingAssignmentsItem {
	id: string;
	name: string;
	scope: ListRepricingAssignmentsItemScope;
	scopeLabel: string;
	strategy: string;
	strategyLabel: string;
	params: { [key: string]: any; };
	floorCents?: number | null;
	breakEvenFloor: boolean;
	approvalMode: ListRepricingAssignmentsItemApprovalModeEnum;
	checkEveryHours: number;
	/** The workflow's `active` flag. */
	enabled: boolean;
	workflowId: string;
	lastRunAt?: string | null;
	nextCheckAt?: string | null;
	lastMove?: ListRepricingAssignmentsItemLastMove | null;
	/** Proposals waiting for the seller. */
	waiting: number;
	createdAt: string;
	updatedAt: string;
}
export enum ListRepricingAssignmentsItemApprovalModeEnum {
	Auto = 'auto',
	Ask = 'ask'
}
export function ListRepricingAssignmentsItemFromJSON(json: any): ListRepricingAssignmentsItem {
	return ListRepricingAssignmentsItemFromJSONTyped(json, false);
}
export function ListRepricingAssignmentsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRepricingAssignmentsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'scope': ListRepricingAssignmentsItemScopeFromJSON(json['scope']),
		'scopeLabel': json['scopeLabel'],
		'strategy': json['strategy'],
		'strategyLabel': json['strategyLabel'],
		'params': json['params'],
		'floorCents': json['floorCents'] ?? undefined,
		'breakEvenFloor': json['breakEvenFloor'],
		'approvalMode': json['approvalMode'],
		'checkEveryHours': json['checkEveryHours'],
		'enabled': json['enabled'],
		'workflowId': json['workflowId'],
		'lastRunAt': json['lastRunAt'] ?? undefined,
		'nextCheckAt': json['nextCheckAt'] ?? undefined,
		'lastMove': !exists(json, 'lastMove') ? undefined : ListRepricingAssignmentsItemLastMoveFromJSON(json['lastMove']),
		'waiting': json['waiting'],
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function ListRepricingAssignmentsItemToJSON(value?: ListRepricingAssignmentsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'scope': ListRepricingAssignmentsItemScopeToJSON(value.scope),
		'scopeLabel': value.scopeLabel,
		'strategy': value.strategy,
		'strategyLabel': value.strategyLabel,
		'params': value.params,
		'floorCents': value.floorCents,
		'breakEvenFloor': value.breakEvenFloor,
		'approvalMode': value.approvalMode,
		'checkEveryHours': value.checkEveryHours,
		'enabled': value.enabled,
		'workflowId': value.workflowId,
		'lastRunAt': value.lastRunAt,
		'nextCheckAt': value.nextCheckAt,
		'lastMove': ListRepricingAssignmentsItemLastMoveToJSON(value.lastMove),
		'waiting': value.waiting,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
