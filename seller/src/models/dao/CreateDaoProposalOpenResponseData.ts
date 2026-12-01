export interface CreateDaoProposalOpenResponseData {
	eligibleVoters: number;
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
export function CreateDaoProposalOpenResponseDataFromJSON(json: any): CreateDaoProposalOpenResponseData {
	return CreateDaoProposalOpenResponseDataFromJSONTyped(json, false);
}
export function CreateDaoProposalOpenResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalOpenResponseData {
	if (json == null) return json;
	return {
		'eligibleVoters': json['eligibleVoters'],
		'id': json['id'],
		'title': json['title'],
		'body': json['body'],
		'beneficiaryKind': json['beneficiaryKind'],
		'beneficiaryNote': json['beneficiaryNote'] ?? undefined,
		'requestedBaseUnits': json['requestedBaseUnits'] ?? undefined,
		'status': json['status'],
		'totalVotingPower': json['totalVotingPower'],
		'powerFor': json['powerFor'],
		'powerAgainst': json['powerAgainst'],
		'powerAbstain': json['powerAbstain'],
		'quorumBps': json['quorumBps'],
		'passThresholdBps': json['passThresholdBps'],
		'opensAt': json['opensAt'] ?? undefined,
		'closesAt': json['closesAt'] ?? undefined,
		'talliedAt': json['talliedAt'] ?? undefined,
		'vetoedReason': json['vetoedReason'] ?? undefined,
		'charityGoalId': json['charityGoalId'] ?? undefined,
		'proposalKind': json['proposalKind'],
		'params': json['params'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function CreateDaoProposalOpenResponseDataToJSON(value?: CreateDaoProposalOpenResponseData | null): any {
	if (value == null) return value;
	return {
		'eligibleVoters': value.eligibleVoters,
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
