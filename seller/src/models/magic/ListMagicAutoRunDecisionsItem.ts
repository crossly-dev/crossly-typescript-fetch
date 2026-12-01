export interface ListMagicAutoRunDecisionsItem {
	id: string;
	runId: string;
	itemRef: string;
	version: number;
	actor: ListMagicAutoRunDecisionsItemActorEnum;
	mode?: ListMagicAutoRunDecisionsItemModeEnum;
	verdict?: ListMagicAutoRunDecisionsItemVerdictEnum;
	acceptedKeys: Array<string>;
	rejectedKeys: Array<string>;
	score?: number | null;
	thresholdVersion?: string | null;
	draftId?: string | null;
	listingId?: string | null;
	undoneAt?: string | null;
	createdAt: string;
}
export enum ListMagicAutoRunDecisionsItemActorEnum {
	Seller = 'seller',
	Auto = 'auto'
}/**
*/
export enum ListMagicAutoRunDecisionsItemModeEnum {
	Off = 'off',
	Auto = 'auto',
	ReviewAll = 'review_all'
}/**
*/
export enum ListMagicAutoRunDecisionsItemVerdictEnum {
	Accept = 'accept',
	None = 'none',
	Review = 'review'
}
export function ListMagicAutoRunDecisionsItemFromJSON(json: any): ListMagicAutoRunDecisionsItem {
	return ListMagicAutoRunDecisionsItemFromJSONTyped(json, false);
}
export function ListMagicAutoRunDecisionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMagicAutoRunDecisionsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'runId': json['runId'],
		'itemRef': json['itemRef'],
		'version': json['version'],
		'actor': json['actor'],
		'mode': json['mode'] ?? undefined,
		'verdict': json['verdict'] ?? undefined,
		'acceptedKeys': json['acceptedKeys'],
		'rejectedKeys': json['rejectedKeys'],
		'score': json['score'] ?? undefined,
		'thresholdVersion': json['thresholdVersion'] ?? undefined,
		'draftId': json['draftId'] ?? undefined,
		'listingId': json['listingId'] ?? undefined,
		'undoneAt': json['undoneAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListMagicAutoRunDecisionsItemToJSON(value?: ListMagicAutoRunDecisionsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'runId': value.runId,
		'itemRef': value.itemRef,
		'version': value.version,
		'actor': value.actor,
		'mode': value.mode,
		'verdict': value.verdict,
		'acceptedKeys': value.acceptedKeys,
		'rejectedKeys': value.rejectedKeys,
		'score': value.score,
		'thresholdVersion': value.thresholdVersion,
		'draftId': value.draftId,
		'listingId': value.listingId,
		'undoneAt': value.undoneAt,
		'createdAt': value.createdAt,
	};
}
