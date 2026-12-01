import { CreateCreatorImportCommitResponseDataCreated, CreateCreatorImportCommitResponseDataCreatedFromJSON, CreateCreatorImportCommitResponseDataCreatedToJSON } from './CreateCreatorImportCommitResponseDataCreated.ts';
import { CreateCreatorImportCommitResponseDataPending, CreateCreatorImportCommitResponseDataPendingFromJSON, CreateCreatorImportCommitResponseDataPendingToJSON } from './CreateCreatorImportCommitResponseDataPending.ts';
export interface CreateCreatorImportCommitResponseData {
	importId: string;
	created: Array<CreateCreatorImportCommitResponseDataCreated>;
	/** Items that need a file in their editor (models, decor, interactive) or failed with a reason. */
	pending: Array<CreateCreatorImportCommitResponseDataPending>;
}
export function CreateCreatorImportCommitResponseDataFromJSON(json: any): CreateCreatorImportCommitResponseData {
	return CreateCreatorImportCommitResponseDataFromJSONTyped(json, false);
}
export function CreateCreatorImportCommitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorImportCommitResponseData {
	if (json == null) return json;
	return {
		'importId': json['importId'],
		'created': ((json['created'] as Array<any>).map(CreateCreatorImportCommitResponseDataCreatedFromJSON)),
		'pending': ((json['pending'] as Array<any>).map(CreateCreatorImportCommitResponseDataPendingFromJSON)),
	};
}
export function CreateCreatorImportCommitResponseDataToJSON(value?: CreateCreatorImportCommitResponseData | null): any {
	if (value == null) return value;
	return {
		'importId': value.importId,
		'created': ((value.created as Array<any>).map(CreateCreatorImportCommitResponseDataCreatedToJSON)),
		'pending': ((value.pending as Array<any>).map(CreateCreatorImportCommitResponseDataPendingToJSON)),
	};
}
