export interface CreateMagicAutoRunResponse {
	mode: CreateMagicAutoRunResponseModeEnum;
	listingId?: string | null;
	/** Keys Crossly picked: the draft's comps on an accept, the pre-marked set otherwise. */
	suggestedKeys: Array<string>;
	runId: string;
	draftId?: string | null;
	title?: string | null;
	confidence: number;
	verdict: CreateMagicAutoRunResponseVerdictEnum;
	decisionIds: Array<string>;
}
export enum CreateMagicAutoRunResponseModeEnum {
	Off = 'off',
	Auto = 'auto',
	ReviewAll = 'review_all'
}/**
*/
export enum CreateMagicAutoRunResponseVerdictEnum {
	None = 'none',
	Accepted = 'accepted',
	Review = 'review'
}
export function CreateMagicAutoRunResponseFromJSON(json: any): CreateMagicAutoRunResponse {
	return CreateMagicAutoRunResponseFromJSONTyped(json, false);
}
export function CreateMagicAutoRunResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicAutoRunResponse {
	if (json == null) return json;
	return {
		'mode': json['mode'],
		'listingId': json['listingId'] ?? undefined,
		'suggestedKeys': json['suggestedKeys'],
		'runId': json['runId'],
		'draftId': json['draftId'] ?? undefined,
		'title': json['title'] ?? undefined,
		'confidence': json['confidence'],
		'verdict': json['verdict'],
		'decisionIds': json['decisionIds'],
	};
}
export function CreateMagicAutoRunResponseToJSON(value?: CreateMagicAutoRunResponse | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'listingId': value.listingId,
		'suggestedKeys': value.suggestedKeys,
		'runId': value.runId,
		'draftId': value.draftId,
		'title': value.title,
		'confidence': value.confidence,
		'verdict': value.verdict,
		'decisionIds': value.decisionIds,
	};
}
