export interface GetWorldExperienceModerationResponseDataLatestReview {
	requestId: string;
	state: string;
	lane?: string | null;
	reviewNote?: string | null;
	decidedAt?: string | null;
}
export function GetWorldExperienceModerationResponseDataLatestReviewFromJSON(json: any): GetWorldExperienceModerationResponseDataLatestReview {
	return GetWorldExperienceModerationResponseDataLatestReviewFromJSONTyped(json, false);
}
export function GetWorldExperienceModerationResponseDataLatestReviewFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationResponseDataLatestReview {
	if (json == null) return json;
	return {
		'requestId': json['requestId'],
		'state': json['state'],
		'lane': json['lane'] ?? undefined,
		'reviewNote': json['reviewNote'] ?? undefined,
		'decidedAt': json['decidedAt'] ?? undefined,
	};
}
export function GetWorldExperienceModerationResponseDataLatestReviewToJSON(value?: GetWorldExperienceModerationResponseDataLatestReview | null): any {
	if (value == null) return value;
	return {
		'requestId': value.requestId,
		'state': value.state,
		'lane': value.lane,
		'reviewNote': value.reviewNote,
		'decidedAt': value.decidedAt,
	};
}
