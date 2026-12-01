export interface CreateCbxWalletChallengeRequest {
	subjectId: string;
	address: string;
}
export function CreateCbxWalletChallengeRequestFromJSON(json: any): CreateCbxWalletChallengeRequest {
	return CreateCbxWalletChallengeRequestFromJSONTyped(json, false);
}
export function CreateCbxWalletChallengeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletChallengeRequest {
	if (json == null) return json;
	return {
		'subjectId': json['subjectId'],
		'address': json['address'],
	};
}
export function CreateCbxWalletChallengeRequestToJSON(value?: CreateCbxWalletChallengeRequest | null): any {
	if (value == null) return value;
	return {
		'subjectId': value.subjectId,
		'address': value.address,
	};
}
