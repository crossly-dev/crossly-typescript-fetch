import { exists, mapValues } from '../../runtime.ts';
import {
  KindId,
  KindIdFromJSON,
  KindIdFromJSONTyped,
  KindIdToJSON,
} from '../common/KindId.ts';
import {
  ListListingRevisionsItemDiff,
  ListListingRevisionsItemDiffFromJSON,
  ListListingRevisionsItemDiffFromJSONTyped,
  ListListingRevisionsItemDiffToJSON,
} from './ListListingRevisionsItemDiff.ts';

export interface ListListingRevisionsItem {
  id: string;
  listingId: string;
  changeSetId: string;
  source: ListListingRevisionsItemSourceEnum;
  label?: string | null;
  actor: KindId;
  diff: ListListingRevisionsItemDiff;
  createdAt: string;
  /**
   * When the change set it belongs to was undone; null while it stands.
   */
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'listingId': json['listingId'],
    'changeSetId': json['changeSetId'],
    'source': json['source'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'actor': KindIdFromJSON(json['actor']),
    'diff': ListListingRevisionsItemDiffFromJSON(json['diff']),
    'createdAt': json['createdAt'],
    'revertedAt': !exists(json, 'revertedAt') ? undefined : json['revertedAt'],
  };
}

export function ListListingRevisionsItemToJSON(value?: ListListingRevisionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

