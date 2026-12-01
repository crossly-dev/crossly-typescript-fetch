export interface CreateCosmDesignerSubmitForReviewResponseData {
	reviewId: string;
	state: string;
	created: boolean;
	submittedAt: Date;
}
export function CreateCosmDesignerSubmitForReviewResponseDataFromJSON(json: any): CreateCosmDesignerSubmitForReviewResponseData {
	return CreateCosmDesignerSubmitForReviewResponseDataFromJSONTyped(json, false);
}
export function CreateCosmDesignerSubmitForReviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerSubmitForReviewResponseData {
	if (json == null) return json;
	return {
		'reviewId': json['reviewId'],
		'state': json['state'],
		'created': json['created'],
		'submittedAt': (new Date(json['submittedAt'])),
	};
}
export function CreateCosmDesignerSubmitForReviewResponseDataToJSON(value?: CreateCosmDesignerSubmitForReviewResponseData | null): any {
	if (value == null) return value;
	return {
		'reviewId': value.reviewId,
		'state': value.state,
		'created': value.created,
		'submittedAt': (value.submittedAt.toISOString()),
	};
}
