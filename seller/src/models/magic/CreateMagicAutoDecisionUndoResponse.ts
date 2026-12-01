import { exists, mapValues } from '../../runtime.ts';
import {
  ListMagicAutoRunDecisionsItem,
  ListMagicAutoRunDecisionsItemFromJSON,
  ListMagicAutoRunDecisionsItemFromJSONTyped,
  ListMagicAutoRunDecisionsItemToJSON,
} from './ListMagicAutoRunDecisionsItem.ts';

export interface CreateMagicAutoDecisionUndoResponse {
  decision: ListMagicAutoRunDecisionsItem;
  deletedDraftId?: string | null;
  deletedListingId?: string | null;
  /**
   * The keys to pre-mark in the deck after the undo.
   */
  suggestedKeys: Array<string>;
}

export function CreateMagicAutoDecisionUndoResponseFromJSON(json: any): CreateMagicAutoDecisionUndoResponse {
  return CreateMagicAutoDecisionUndoResponseFromJSONTyped(json, false);
}

export function CreateMagicAutoDecisionUndoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicAutoDecisionUndoResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'decision': ListMagicAutoRunDecisionsItemFromJSON(json['decision']),
    'deletedDraftId': !exists(json, 'deletedDraftId') ? undefined : json['deletedDraftId'],
    'deletedListingId': !exists(json, 'deletedListingId') ? undefined : json['deletedListingId'],
    'suggestedKeys': json['suggestedKeys'],
  };
}

export function CreateMagicAutoDecisionUndoResponseToJSON(value?: CreateMagicAutoDecisionUndoResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'decision': ListMagicAutoRunDecisionsItemToJSON(value.decision),
    'deletedDraftId': value.deletedDraftId,
    'deletedListingId': value.deletedListingId,
    'suggestedKeys': value.suggestedKeys,
  };
}

