import { CreateListingChangeSetRevertResponseDataSkipped, CreateListingChangeSetRevertResponseDataSkippedFromJSON, CreateListingChangeSetRevertResponseDataSkippedToJSON } from './CreateListingChangeSetRevertResponseDataSkipped.ts';
export interface CreateListingChangeSetRevertResponseData {
	/** The change set that recorded the undo / restore. */
	changeSetId?: string | null;
	/** Listings put back. */
	reverted: number;
	/** Fields left alone because they were changed again after the change set. */
	skipped: Array<CreateListingChangeSetRevertResponseDataSkipped>;
	/** The marketplace push's tracked job, when the revert went out as one. */
	bulkJobId?: string | null;
}
export function CreateListingChangeSetRevertResponseDataFromJSON(json: any): CreateListingChangeSetRevertResponseData {
	return CreateListingChangeSetRevertResponseDataFromJSONTyped(json, false);
}
export function CreateListingChangeSetRevertResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingChangeSetRevertResponseData {
	if (json == null) return json;
	return {
		'changeSetId': json['changeSetId'] ?? undefined,
		'reverted': json['reverted'],
		'skipped': ((json['skipped'] as Array<any>).map(CreateListingChangeSetRevertResponseDataSkippedFromJSON)),
		'bulkJobId': json['bulkJobId'] ?? undefined,
	};
}
export function CreateListingChangeSetRevertResponseDataToJSON(value?: CreateListingChangeSetRevertResponseData | null): any {
	if (value == null) return value;
	return {
		'changeSetId': value.changeSetId,
		'reverted': value.reverted,
		'skipped': ((value.skipped as Array<any>).map(CreateListingChangeSetRevertResponseDataSkippedToJSON)),
		'bulkJobId': value.bulkJobId,
	};
}
