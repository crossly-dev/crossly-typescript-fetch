import { exists } from '../../runtime.ts';
import { CreateDaoProposalRequestCharityGoal, CreateDaoProposalRequestCharityGoalFromJSON, CreateDaoProposalRequestCharityGoalToJSON } from './CreateDaoProposalRequestCharityGoal.ts';
export interface CreateDaoProposalRequest {
	subjectId: string;
	title: string;
	body: string;
	beneficiaryKind: CreateDaoProposalRequestBeneficiaryKindEnum;
	beneficiaryNote?: string;
	requestedBaseUnits?: string;
	proposalKind?: CreateDaoProposalRequestProposalKindEnum;
	params?: { [key: string]: any; };
	quorumBps?: number;
	passThresholdBps?: number;
	charityGoal?: CreateDaoProposalRequestCharityGoal;
}
export enum CreateDaoProposalRequestBeneficiaryKindEnum {
	Marketing = 'marketing',
	Policy = 'policy',
	Grant = 'grant',
	CommunityEvent = 'community_event',
	Charity = 'charity',
	FundingPool = 'funding_pool'
}/**
*/
export enum CreateDaoProposalRequestProposalKindEnum {
	Spend = 'spend',
	PoolParameter = 'pool_parameter',
	PoolAllocation = 'pool_allocation',
	SpendCategory = 'spend_category',
	SupplierAllowlist = 'supplier_allowlist'
}
export function CreateDaoProposalRequestFromJSON(json: any): CreateDaoProposalRequest {
	return CreateDaoProposalRequestFromJSONTyped(json, false);
}
export function CreateDaoProposalRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalRequest {
	if (json == null) return json;
	return {
		'subjectId': json['subjectId'],
		'title': json['title'],
		'body': json['body'],
		'beneficiaryKind': json['beneficiaryKind'],
		'beneficiaryNote': json['beneficiaryNote'] ?? undefined,
		'requestedBaseUnits': json['requestedBaseUnits'] ?? undefined,
		'proposalKind': json['proposalKind'] ?? undefined,
		'params': json['params'] ?? undefined,
		'quorumBps': json['quorumBps'] ?? undefined,
		'passThresholdBps': json['passThresholdBps'] ?? undefined,
		'charityGoal': !exists(json, 'charityGoal') ? undefined : CreateDaoProposalRequestCharityGoalFromJSON(json['charityGoal']),
	};
}
export function CreateDaoProposalRequestToJSON(value?: CreateDaoProposalRequest | null): any {
	if (value == null) return value;
	return {
		'subjectId': value.subjectId,
		'title': value.title,
		'body': value.body,
		'beneficiaryKind': value.beneficiaryKind,
		'beneficiaryNote': value.beneficiaryNote,
		'requestedBaseUnits': value.requestedBaseUnits,
		'proposalKind': value.proposalKind,
		'params': value.params,
		'quorumBps': value.quorumBps,
		'passThresholdBps': value.passThresholdBps,
		'charityGoal': CreateDaoProposalRequestCharityGoalToJSON(value.charityGoal),
	};
}
