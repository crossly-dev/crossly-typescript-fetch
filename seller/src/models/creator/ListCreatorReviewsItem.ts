export interface ListCreatorReviewsItem {
	kind: ListCreatorReviewsItemKindEnum;
	/** The id the matching admin decision route takes (cosmetic id, MML version id, card game version id). */
	reviewId: string;
	subjectId: string;
	subjectName: string;
	version?: string | null;
	state: ListCreatorReviewsItemStateEnum;
	note?: string | null;
	submittedAt: string;
	decidedAt?: string | null;
}
export enum ListCreatorReviewsItemKindEnum {
	Item = 'item',
	Model = 'model',
	Interactive = 'interactive',
	ClassicGame = 'classic_game',
	CardGame = 'card_game',
	Toolbox = 'toolbox',
	Notification = 'notification',
	GameMedia = 'game_media'
}/**
*/
export enum ListCreatorReviewsItemStateEnum {
	Superseded = 'superseded',
	InReview = 'in_review',
	Rejected = 'rejected',
	Approved = 'approved',
	Withdrawn = 'withdrawn'
}
export function ListCreatorReviewsItemFromJSON(json: any): ListCreatorReviewsItem {
	return ListCreatorReviewsItemFromJSONTyped(json, false);
}
export function ListCreatorReviewsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorReviewsItem {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'reviewId': json['reviewId'],
		'subjectId': json['subjectId'],
		'subjectName': json['subjectName'],
		'version': json['version'] ?? undefined,
		'state': json['state'],
		'note': json['note'] ?? undefined,
		'submittedAt': json['submittedAt'],
		'decidedAt': json['decidedAt'] ?? undefined,
	};
}
export function ListCreatorReviewsItemToJSON(value?: ListCreatorReviewsItem | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'reviewId': value.reviewId,
		'subjectId': value.subjectId,
		'subjectName': value.subjectName,
		'version': value.version,
		'state': value.state,
		'note': value.note,
		'submittedAt': value.submittedAt,
		'decidedAt': value.decidedAt,
	};
}
