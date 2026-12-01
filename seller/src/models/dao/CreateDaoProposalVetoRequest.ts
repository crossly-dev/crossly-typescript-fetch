export interface CreateDaoProposalVetoRequest {
	reason: string;
	vetoedByUserId: string;
}
export function CreateDaoProposalVetoRequestFromJSON(json: any): CreateDaoProposalVetoRequest {
	return CreateDaoProposalVetoRequestFromJSONTyped(json, false);
}
export function CreateDaoProposalVetoRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalVetoRequest {
	if (json == null) return json;
	return {
		'reason': json['reason'],
		'vetoedByUserId': json['vetoedByUserId'],
	};
}
export function CreateDaoProposalVetoRequestToJSON(value?: CreateDaoProposalVetoRequest | null): any {
	if (value == null) return value;
	return {
		'reason': value.reason,
		'vetoedByUserId': value.vetoedByUserId,
	};
}
