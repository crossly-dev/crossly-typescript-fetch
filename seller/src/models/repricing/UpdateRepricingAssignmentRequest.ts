import { exists } from '../../runtime.ts';
import { UpdateRepricingAssignmentRequestScope, UpdateRepricingAssignmentRequestScopeFromJSON, UpdateRepricingAssignmentRequestScopeToJSON } from './UpdateRepricingAssignmentRequestScope.ts';
export interface UpdateRepricingAssignmentRequest {
	name?: string;
	scope?: UpdateRepricingAssignmentRequestScope;
	strategy?: UpdateRepricingAssignmentRequestStrategyEnum;
	params?: { [key: string]: any; };
	floorCents?: number | null;
	breakEvenFloor?: boolean;
	approvalMode?: UpdateRepricingAssignmentRequestApprovalModeEnum;
	checkEveryHours?: number;
	enabled?: boolean;
}
export enum UpdateRepricingAssignmentRequestStrategyEnum {
	UndercutLowest = 'undercut_lowest',
	MatchMarket = 'match_market',
	ScheduledDecay = 'scheduled_decay',
	RaiseBack = 'raise_back',
	SoldMedian = 'sold_median'
}/**
*/
export enum UpdateRepricingAssignmentRequestApprovalModeEnum {
	Auto = 'auto',
	Ask = 'ask'
}
export function UpdateRepricingAssignmentRequestFromJSON(json: any): UpdateRepricingAssignmentRequest {
	return UpdateRepricingAssignmentRequestFromJSONTyped(json, false);
}
export function UpdateRepricingAssignmentRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateRepricingAssignmentRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'scope': !exists(json, 'scope') ? undefined : UpdateRepricingAssignmentRequestScopeFromJSON(json['scope']),
		'strategy': json['strategy'] ?? undefined,
		'params': json['params'] ?? undefined,
		'floorCents': json['floorCents'] ?? undefined,
		'breakEvenFloor': json['breakEvenFloor'] ?? undefined,
		'approvalMode': json['approvalMode'] ?? undefined,
		'checkEveryHours': json['checkEveryHours'] ?? undefined,
		'enabled': json['enabled'] ?? undefined,
	};
}
export function UpdateRepricingAssignmentRequestToJSON(value?: UpdateRepricingAssignmentRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'scope': UpdateRepricingAssignmentRequestScopeToJSON(value.scope),
		'strategy': value.strategy,
		'params': value.params,
		'floorCents': value.floorCents,
		'breakEvenFloor': value.breakEvenFloor,
		'approvalMode': value.approvalMode,
		'checkEveryHours': value.checkEveryHours,
		'enabled': value.enabled,
	};
}
