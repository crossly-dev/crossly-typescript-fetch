export interface ListFundingDrawsItemTimeline {
	stage: ListFundingDrawsItemTimelineStageEnum;
	label: string;
	at?: string | null;
	state: ListFundingDrawsItemTimelineStateEnum;
}
export enum ListFundingDrawsItemTimelineStageEnum {
	Disbursed = 'disbursed',
	Requested = 'requested',
	Rejected = 'rejected',
	Reversed = 'reversed',
	Approved = 'approved',
	Spent = 'spent',
	Repaid = 'repaid'
}/**
*/
export enum ListFundingDrawsItemTimelineStateEnum {
	Skipped = 'skipped',
	Current = 'current',
	Upcoming = 'upcoming',
	Done = 'done'
}
export function ListFundingDrawsItemTimelineFromJSON(json: any): ListFundingDrawsItemTimeline {
	return ListFundingDrawsItemTimelineFromJSONTyped(json, false);
}
export function ListFundingDrawsItemTimelineFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListFundingDrawsItemTimeline {
	if (json == null) return json;
	return {
		'stage': json['stage'],
		'label': json['label'],
		'at': json['at'] ?? undefined,
		'state': json['state'],
	};
}
export function ListFundingDrawsItemTimelineToJSON(value?: ListFundingDrawsItemTimeline | null): any {
	if (value == null) return value;
	return {
		'stage': value.stage,
		'label': value.label,
		'at': value.at,
		'state': value.state,
	};
}
