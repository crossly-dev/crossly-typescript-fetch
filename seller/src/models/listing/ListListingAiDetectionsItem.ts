export interface ListListingAiDetectionsItem {
	id: string;
	url: string;
	verdict: ListListingAiDetectionsItemVerdictEnum;
	/** coalesce(resolution, verdict) = 'ai' — what the shop tag uses. */
	flagged: boolean;
	/** 'flagged' | 'review' | 'disputed' | 'cleared' | 'clear' — one word for a UI chip. */
	status: ListListingAiDetectionsItemStatusEnum;
	source: string;
	score?: number | null;
	generator?: string | null;
	evidence: Array<string>;
	disputedAt?: string | null;
	resolvedAt?: string | null;
	resolution?: ListListingAiDetectionsItemResolutionEnum;
	createdAt: string;
}
export enum ListListingAiDetectionsItemVerdictEnum {
	Review = 'review',
	Ai = 'ai',
	Clear = 'clear'
}/**
*/
export enum ListListingAiDetectionsItemStatusEnum {
	Review = 'review',
	Clear = 'clear',
	Flagged = 'flagged',
	Disputed = 'disputed',
	Cleared = 'cleared'
}/**
*/
export enum ListListingAiDetectionsItemResolutionEnum {
	Ai = 'ai',
	Clear = 'clear'
}
export function ListListingAiDetectionsItemFromJSON(json: any): ListListingAiDetectionsItem {
	return ListListingAiDetectionsItemFromJSONTyped(json, false);
}
export function ListListingAiDetectionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingAiDetectionsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'url': json['url'],
		'verdict': json['verdict'],
		'flagged': json['flagged'],
		'status': json['status'],
		'source': json['source'],
		'score': json['score'] ?? undefined,
		'generator': json['generator'] ?? undefined,
		'evidence': json['evidence'],
		'disputedAt': json['disputedAt'] ?? undefined,
		'resolvedAt': json['resolvedAt'] ?? undefined,
		'resolution': json['resolution'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListListingAiDetectionsItemToJSON(value?: ListListingAiDetectionsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'url': value.url,
		'verdict': value.verdict,
		'flagged': value.flagged,
		'status': value.status,
		'source': value.source,
		'score': value.score,
		'generator': value.generator,
		'evidence': value.evidence,
		'disputedAt': value.disputedAt,
		'resolvedAt': value.resolvedAt,
		'resolution': value.resolution,
		'createdAt': value.createdAt,
	};
}
