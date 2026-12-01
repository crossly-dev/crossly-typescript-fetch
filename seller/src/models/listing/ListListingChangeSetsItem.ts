import { exists, mapValues } from '../../runtime.ts';
import {
  KindId,
  KindIdFromJSON,
  KindIdFromJSONTyped,
  KindIdToJSON,
} from '../common/KindId.ts';
import {
  ListListingChangeSetsItemFieldsItem,
  ListListingChangeSetsItemFieldsItemFromJSON,
  ListListingChangeSetsItemFieldsItemFromJSONTyped,
  ListListingChangeSetsItemFieldsItemToJSON,
} from './ListListingChangeSetsItemFieldsItem.ts';
import {
  ListListingChangeSetsItemSample,
  ListListingChangeSetsItemSampleFromJSON,
  ListListingChangeSetsItemSampleFromJSONTyped,
  ListListingChangeSetsItemSampleToJSON,
} from './ListListingChangeSetsItemSample.ts';

export interface ListListingChangeSetsItem {
  id: string;
  source: ListListingChangeSetsItemSourceEnum;
  label?: string | null;
  rowCount: number;
  fields: Array<ListListingChangeSetsItemFieldsItem>;
  actor: KindId;
  createdAt: string;
  revertedAt?: string | null;
  /**
   * The change set that undid this one.
   */
  revertedByChangeSetId?: string | null;
  /**
   * The change set this one undid (a revert's own change set).
   */
  revertsChangeSetId?: string | null;
  /**
   * A few of its listings, for the row's subtitle.
   */
  sample: Array<ListListingChangeSetsItemSample>;
}

export enum ListListingChangeSetsItemSourceEnum {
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

export function ListListingChangeSetsItemFromJSON(json: any): ListListingChangeSetsItem {
  return ListListingChangeSetsItemFromJSONTyped(json, false);
}

export function ListListingChangeSetsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingChangeSetsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'source': json['source'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'rowCount': json['rowCount'],
    'fields': ((json['fields'] as Array<any>).map(ListListingChangeSetsItemFieldsItemFromJSON)),
    'actor': KindIdFromJSON(json['actor']),
    'createdAt': json['createdAt'],
    'revertedAt': !exists(json, 'revertedAt') ? undefined : json['revertedAt'],
    'revertedByChangeSetId': !exists(json, 'revertedByChangeSetId') ? undefined : json['revertedByChangeSetId'],
    'revertsChangeSetId': !exists(json, 'revertsChangeSetId') ? undefined : json['revertsChangeSetId'],
    'sample': ((json['sample'] as Array<any>).map(ListListingChangeSetsItemSampleFromJSON)),
  };
}

export function ListListingChangeSetsItemToJSON(value?: ListListingChangeSetsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'source': value.source,
    'label': value.label,
    'rowCount': value.rowCount,
    'fields': ((value.fields as Array<any>).map(ListListingChangeSetsItemFieldsItemToJSON)),
    'actor': KindIdToJSON(value.actor),
    'createdAt': value.createdAt,
    'revertedAt': value.revertedAt,
    'revertedByChangeSetId': value.revertedByChangeSetId,
    'revertsChangeSetId': value.revertsChangeSetId,
    'sample': ((value.sample as Array<any>).map(ListListingChangeSetsItemSampleToJSON)),
  };
}

