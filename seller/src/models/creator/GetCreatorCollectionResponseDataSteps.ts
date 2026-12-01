export interface GetCreatorCollectionResponseDataSteps {
	key: string;
	label: string;
	state: GetCreatorCollectionResponseDataStepsStateEnum;
	at?: string | null;
	detail?: string | null;
	/** 0..1, the current step only. */
	progress?: number | null;
}
export enum GetCreatorCollectionResponseDataStepsStateEnum {
	Skipped = 'skipped',
	Current = 'current',
	Failed = 'failed',
	Upcoming = 'upcoming',
	Done = 'done'
}
export function GetCreatorCollectionResponseDataStepsFromJSON(json: any): GetCreatorCollectionResponseDataSteps {
	return GetCreatorCollectionResponseDataStepsFromJSONTyped(json, false);
}
export function GetCreatorCollectionResponseDataStepsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataSteps {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'state': json['state'],
		'at': json['at'] ?? undefined,
		'detail': json['detail'] ?? undefined,
		'progress': json['progress'] ?? undefined,
	};
}
export function GetCreatorCollectionResponseDataStepsToJSON(value?: GetCreatorCollectionResponseDataSteps | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'state': value.state,
		'at': value.at,
		'detail': value.detail,
		'progress': value.progress,
	};
}
