export interface CreateDaoProposalVetoResponseData {
	vetoed: boolean;
}
export function CreateDaoProposalVetoResponseDataFromJSON(json: any): CreateDaoProposalVetoResponseData {
	return CreateDaoProposalVetoResponseDataFromJSONTyped(json, false);
}
export function CreateDaoProposalVetoResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalVetoResponseData {
	if (json == null) return json;
	return {
		'vetoed': json['vetoed'],
	};
}
export function CreateDaoProposalVetoResponseDataToJSON(value?: CreateDaoProposalVetoResponseData | null): any {
	if (value == null) return value;
	return {
		'vetoed': value.vetoed,
	};
}
