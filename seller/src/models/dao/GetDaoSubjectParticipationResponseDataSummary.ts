export interface GetDaoSubjectParticipationResponseDataSummary {
	eligibleProposals: number;
	votedProposals: number;
	/** voted / eligible in bps; null with nothing eligible. */
	turnoutBps?: number | null;
	liveWeight: string;
	/** The latest snapshot's share of the frozen total, in bps; null before any snapshot. */
	shareBps?: number | null;
	_for: number;
	against: number;
	abstain: number;
}
export function GetDaoSubjectParticipationResponseDataSummaryFromJSON(json: any): GetDaoSubjectParticipationResponseDataSummary {
	return GetDaoSubjectParticipationResponseDataSummaryFromJSONTyped(json, false);
}
export function GetDaoSubjectParticipationResponseDataSummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDaoSubjectParticipationResponseDataSummary {
	if (json == null) return json;
	return {
		'eligibleProposals': json['eligibleProposals'],
		'votedProposals': json['votedProposals'],
		'turnoutBps': json['turnoutBps'] ?? undefined,
		'liveWeight': json['liveWeight'],
		'shareBps': json['shareBps'] ?? undefined,
		'_for': json['for'],
		'against': json['against'],
		'abstain': json['abstain'],
	};
}
export function GetDaoSubjectParticipationResponseDataSummaryToJSON(value?: GetDaoSubjectParticipationResponseDataSummary | null): any {
	if (value == null) return value;
	return {
		'eligibleProposals': value.eligibleProposals,
		'votedProposals': value.votedProposals,
		'turnoutBps': value.turnoutBps,
		'liveWeight': value.liveWeight,
		'shareBps': value.shareBps,
		'for': value._for,
		'against': value.against,
		'abstain': value.abstain,
	};
}
