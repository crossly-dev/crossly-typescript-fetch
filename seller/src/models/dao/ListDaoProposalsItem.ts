import { exists, mapValues } from '../../runtime.ts';
export interface ListDaoProposalsItem {
  id: string;
  title: string;
  body: string;
  beneficiaryKind: string;
  beneficiaryNote?: string | null;
  requestedBaseUnits?: string | null;
  status: string;
  totalVotingPower: string;
  powerFor: string;
  powerAgainst: string;
  powerAbstain: string;
  quorumBps: number;
  passThresholdBps: number;
  opensAt?: string | null;
  closesAt?: string | null;
  talliedAt?: string | null;
  vetoedReason?: string | null;
  charityGoalId?: string | null;
  proposalKind: string;
  params?: { [key: string]: any; } | null;
  createdAt: string;
}

export function ListDaoProposalsItemFromJSON(json: any): ListDaoProposalsItem {
  return ListDaoProposalsItemFromJSONTyped(json, false);
}

export function ListDaoProposalsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDaoProposalsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'body': json['body'],
    'beneficiaryKind': json['beneficiaryKind'],
    'beneficiaryNote': !exists(json, 'beneficiaryNote') ? undefined : json['beneficiaryNote'],
    'requestedBaseUnits': !exists(json, 'requestedBaseUnits') ? undefined : json['requestedBaseUnits'],
    'status': json['status'],
    'totalVotingPower': json['totalVotingPower'],
    'powerFor': json['powerFor'],
    'powerAgainst': json['powerAgainst'],
    'powerAbstain': json['powerAbstain'],
    'quorumBps': json['quorumBps'],
    'passThresholdBps': json['passThresholdBps'],
    'opensAt': !exists(json, 'opensAt') ? undefined : json['opensAt'],
    'closesAt': !exists(json, 'closesAt') ? undefined : json['closesAt'],
    'talliedAt': !exists(json, 'talliedAt') ? undefined : json['talliedAt'],
    'vetoedReason': !exists(json, 'vetoedReason') ? undefined : json['vetoedReason'],
    'charityGoalId': !exists(json, 'charityGoalId') ? undefined : json['charityGoalId'],
    'proposalKind': json['proposalKind'],
    'params': !exists(json, 'params') ? undefined : json['params'],
    'createdAt': json['createdAt'],
  };
}

export function ListDaoProposalsItemToJSON(value?: ListDaoProposalsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'body': value.body,
    'beneficiaryKind': value.beneficiaryKind,
    'beneficiaryNote': value.beneficiaryNote,
    'requestedBaseUnits': value.requestedBaseUnits,
    'status': value.status,
    'totalVotingPower': value.totalVotingPower,
    'powerFor': value.powerFor,
    'powerAgainst': value.powerAgainst,
    'powerAbstain': value.powerAbstain,
    'quorumBps': value.quorumBps,
    'passThresholdBps': value.passThresholdBps,
    'opensAt': value.opensAt,
    'closesAt': value.closesAt,
    'talliedAt': value.talliedAt,
    'vetoedReason': value.vetoedReason,
    'charityGoalId': value.charityGoalId,
    'proposalKind': value.proposalKind,
    'params': value.params,
    'createdAt': value.createdAt,
  };
}

