import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDaoProposalRequestCharityGoal,
  CreateDaoProposalRequestCharityGoalFromJSON,
  CreateDaoProposalRequestCharityGoalFromJSONTyped,
  CreateDaoProposalRequestCharityGoalToJSON,
} from './CreateDaoProposalRequestCharityGoal.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'title': json['title'],
    'body': json['body'],
    'beneficiaryKind': json['beneficiaryKind'],
    'beneficiaryNote': !exists(json, 'beneficiaryNote') ? undefined : json['beneficiaryNote'],
    'requestedBaseUnits': !exists(json, 'requestedBaseUnits') ? undefined : json['requestedBaseUnits'],
    'proposalKind': !exists(json, 'proposalKind') ? undefined : json['proposalKind'],
    'params': !exists(json, 'params') ? undefined : json['params'],
    'quorumBps': !exists(json, 'quorumBps') ? undefined : json['quorumBps'],
    'passThresholdBps': !exists(json, 'passThresholdBps') ? undefined : json['passThresholdBps'],
    'charityGoal': !exists(json, 'charityGoal') ? undefined : CreateDaoProposalRequestCharityGoalFromJSON(json['charityGoal']),
  };
}

export function CreateDaoProposalRequestToJSON(value?: CreateDaoProposalRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

