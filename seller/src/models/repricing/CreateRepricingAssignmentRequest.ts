import { CreateRepricingAssignmentRequestScope, CreateRepricingAssignmentRequestScopeFromJSON, CreateRepricingAssignmentRequestScopeToJSON } from './CreateRepricingAssignmentRequestScope.ts';
export interface CreateRepricingAssignmentRequest {
	scope: CreateRepricingAssignmentRequestScope;
	strategy: CreateRepricingAssignmentRequestStrategyEnum;
	name?: string;
	params?: { [key: string]: any; };
	floorCents?: number | null;
	breakEvenFloor?: boolean;
	approvalMode?: CreateRepricingAssignmentRequestApprovalModeEnum;
	checkEveryHours?: number;
	enabled?: boolean;
}
export enum CreateRepricingAssignmentRequestStrategyEnum {
	UndercutLowest = 'undercut_lowest',
	MatchMarket = 'match_market',
	ScheduledDecay = 'scheduled_decay',
	RaiseBack = 'raise_back',
	SoldMedian = 'sold_median'
}/**
*/
export enum CreateRepricingAssignmentRequestApprovalModeEnum {
	Auto = 'auto',
	Ask = 'ask'
}
export function CreateRepricingAssignmentRequestFromJSON(json: any): CreateRepricingAssignmentRequest {
	return CreateRepricingAssignmentRequestFromJSONTyped(json, false);
}
export function CreateRepricingAssignmentRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRepricingAssignmentRequest {
	if (json == null) return json;
	return {
		'scope': CreateRepricingAssignmentRequestScopeFromJSON(json['scope']),
		'strategy': json['strategy'],
		'name': json['name'] ?? undefined,
		'params': json['params'] ?? undefined,
		'floorCents': json['floorCents'] ?? undefined,
		'breakEvenFloor': json['breakEvenFloor'] ?? undefined,
		'approvalMode': json['approvalMode'] ?? undefined,
		'checkEveryHours': json['checkEveryHours'] ?? undefined,
		'enabled': json['enabled'] ?? undefined,
	};
}
export function CreateRepricingAssignmentRequestToJSON(value?: CreateRepricingAssignmentRequest | null): any {
	if (value == null) return value;
	return {
		'scope': CreateRepricingAssignmentRequestScopeToJSON(value.scope),
		'strategy': value.strategy,
		'name': value.name,
		'params': value.params,
		'floorCents': value.floorCents,
		'breakEvenFloor': value.breakEvenFloor,
		'approvalMode': value.approvalMode,
		'checkEveryHours': value.checkEveryHours,
		'enabled': value.enabled,
	};
}
