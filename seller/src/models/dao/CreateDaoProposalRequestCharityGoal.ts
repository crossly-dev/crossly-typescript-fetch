export interface CreateDaoProposalRequestCharityGoal {
	charitySlug: string;
	title: string;
	mission: string;
	targetCents: number;
	endsAt?: string;
}
export function CreateDaoProposalRequestCharityGoalFromJSON(json: any): CreateDaoProposalRequestCharityGoal {
	return CreateDaoProposalRequestCharityGoalFromJSONTyped(json, false);
}
export function CreateDaoProposalRequestCharityGoalFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalRequestCharityGoal {
	if (json == null) return json;
	return {
		'charitySlug': json['charitySlug'],
		'title': json['title'],
		'mission': json['mission'],
		'targetCents': json['targetCents'],
		'endsAt': json['endsAt'] ?? undefined,
	};
}
export function CreateDaoProposalRequestCharityGoalToJSON(value?: CreateDaoProposalRequestCharityGoal | null): any {
	if (value == null) return value;
	return {
		'charitySlug': value.charitySlug,
		'title': value.title,
		'mission': value.mission,
		'targetCents': value.targetCents,
		'endsAt': value.endsAt,
	};
}
