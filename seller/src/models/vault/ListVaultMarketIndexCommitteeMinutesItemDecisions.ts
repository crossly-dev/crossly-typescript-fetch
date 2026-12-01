export interface ListVaultMarketIndexCommitteeMinutesItemDecisions {
	decision: string;
	vote?: string | null;
}
export function ListVaultMarketIndexCommitteeMinutesItemDecisionsFromJSON(json: any): ListVaultMarketIndexCommitteeMinutesItemDecisions {
	return ListVaultMarketIndexCommitteeMinutesItemDecisionsFromJSONTyped(json, false);
}
export function ListVaultMarketIndexCommitteeMinutesItemDecisionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexCommitteeMinutesItemDecisions {
	if (json == null) return json;
	return {
		'decision': json['decision'],
		'vote': json['vote'] ?? undefined,
	};
}
export function ListVaultMarketIndexCommitteeMinutesItemDecisionsToJSON(value?: ListVaultMarketIndexCommitteeMinutesItemDecisions | null): any {
	if (value == null) return value;
	return {
		'decision': value.decision,
		'vote': value.vote,
	};
}
