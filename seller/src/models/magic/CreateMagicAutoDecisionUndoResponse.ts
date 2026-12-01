import { ListMagicAutoRunDecisionsItem, ListMagicAutoRunDecisionsItemFromJSON, ListMagicAutoRunDecisionsItemToJSON } from './ListMagicAutoRunDecisionsItem.ts';
export interface CreateMagicAutoDecisionUndoResponse {
	decision: ListMagicAutoRunDecisionsItem;
	deletedDraftId?: string | null;
	deletedListingId?: string | null;
	/** The keys to pre-mark in the deck after the undo. */
	suggestedKeys: Array<string>;
}
export function CreateMagicAutoDecisionUndoResponseFromJSON(json: any): CreateMagicAutoDecisionUndoResponse {
	return CreateMagicAutoDecisionUndoResponseFromJSONTyped(json, false);
}
export function CreateMagicAutoDecisionUndoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicAutoDecisionUndoResponse {
	if (json == null) return json;
	return {
		'decision': ListMagicAutoRunDecisionsItemFromJSON(json['decision']),
		'deletedDraftId': json['deletedDraftId'] ?? undefined,
		'deletedListingId': json['deletedListingId'] ?? undefined,
		'suggestedKeys': json['suggestedKeys'],
	};
}
export function CreateMagicAutoDecisionUndoResponseToJSON(value?: CreateMagicAutoDecisionUndoResponse | null): any {
	if (value == null) return value;
	return {
		'decision': ListMagicAutoRunDecisionsItemToJSON(value.decision),
		'deletedDraftId': value.deletedDraftId,
		'deletedListingId': value.deletedListingId,
		'suggestedKeys': value.suggestedKeys,
	};
}
