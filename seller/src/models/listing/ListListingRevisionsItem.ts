import { KindId, KindIdFromJSON, KindIdToJSON } from '../common/KindId.ts';
import { ListListingRevisionsItemDiff, ListListingRevisionsItemDiffFromJSON, ListListingRevisionsItemDiffToJSON } from './ListListingRevisionsItemDiff.ts';
export interface ListListingRevisionsItem {
	id: string;
	listingId: string;
	changeSetId: string;
	source: ListListingRevisionsItemSourceEnum;
	label?: string | null;
	actor: KindId;
	diff: ListListingRevisionsItemDiff;
	createdAt: string;
	/** When the change set it belongs to was undone; null while it stands. */
	revertedAt?: string | null;
}
export enum ListListingRevisionsItemSourceEnum {
	Api = 'api',
	Workflow = 'workflow',
	Mcp = 'mcp',
	Grid = 'grid',
	Editor = 'editor',
	BulkEdit = 'bulk_edit',
	AiImprove = 'ai_improve',
	Repricer = 'repricer',
	Restore = 'restore',
	Revert = 'revert'
}
export function ListListingRevisionsItemFromJSON(json: any): ListListingRevisionsItem {
	return ListListingRevisionsItemFromJSONTyped(json, false);
}
export function ListListingRevisionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingRevisionsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'listingId': json['listingId'],
		'changeSetId': json['changeSetId'],
		'source': json['source'],
		'label': json['label'] ?? undefined,
		'actor': KindIdFromJSON(json['actor']),
		'diff': ListListingRevisionsItemDiffFromJSON(json['diff']),
		'createdAt': json['createdAt'],
		'revertedAt': json['revertedAt'] ?? undefined,
	};
}
export function ListListingRevisionsItemToJSON(value?: ListListingRevisionsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'listingId': value.listingId,
		'changeSetId': value.changeSetId,
		'source': value.source,
		'label': value.label,
		'actor': KindIdToJSON(value.actor),
		'diff': ListListingRevisionsItemDiffToJSON(value.diff),
		'createdAt': value.createdAt,
		'revertedAt': value.revertedAt,
	};
}
