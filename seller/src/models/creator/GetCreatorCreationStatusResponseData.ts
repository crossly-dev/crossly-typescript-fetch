import { GetCreatorCollectionResponseDataSteps, GetCreatorCollectionResponseDataStepsFromJSON, GetCreatorCollectionResponseDataStepsToJSON } from './GetCreatorCollectionResponseDataSteps.ts';
export interface GetCreatorCreationStatusResponseData {
	ref: string;
	status: string;
	reviewNote?: string | null;
	updatedAt: string;
	timeline: Array<GetCreatorCollectionResponseDataSteps>;
}
export function GetCreatorCreationStatusResponseDataFromJSON(json: any): GetCreatorCreationStatusResponseData {
	return GetCreatorCreationStatusResponseDataFromJSONTyped(json, false);
}
export function GetCreatorCreationStatusResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCreationStatusResponseData {
	if (json == null) return json;
	return {
		'ref': json['ref'],
		'status': json['status'],
		'reviewNote': json['reviewNote'] ?? undefined,
		'updatedAt': json['updatedAt'],
		'timeline': ((json['timeline'] as Array<any>).map(GetCreatorCollectionResponseDataStepsFromJSON)),
	};
}
export function GetCreatorCreationStatusResponseDataToJSON(value?: GetCreatorCreationStatusResponseData | null): any {
	if (value == null) return value;
	return {
		'ref': value.ref,
		'status': value.status,
		'reviewNote': value.reviewNote,
		'updatedAt': value.updatedAt,
		'timeline': ((value.timeline as Array<any>).map(GetCreatorCollectionResponseDataStepsToJSON)),
	};
}
