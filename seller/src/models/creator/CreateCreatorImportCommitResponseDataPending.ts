export interface CreateCreatorImportCommitResponseDataPending {
	index: number;
	name: string;
	reason: string;
}
export function CreateCreatorImportCommitResponseDataPendingFromJSON(json: any): CreateCreatorImportCommitResponseDataPending {
	return CreateCreatorImportCommitResponseDataPendingFromJSONTyped(json, false);
}
export function CreateCreatorImportCommitResponseDataPendingFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorImportCommitResponseDataPending {
	if (json == null) return json;
	return {
		'index': json['index'],
		'name': json['name'],
		'reason': json['reason'],
	};
}
export function CreateCreatorImportCommitResponseDataPendingToJSON(value?: CreateCreatorImportCommitResponseDataPending | null): any {
	if (value == null) return value;
	return {
		'index': value.index,
		'name': value.name,
		'reason': value.reason,
	};
}
