import { exists, mapValues } from '../../runtime.ts';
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'runId': json['runId'],
    'itemRef': json['itemRef'],
    'version': json['version'],
    'actor': json['actor'],
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
    'verdict': !exists(json, 'verdict') ? undefined : json['verdict'],
    'acceptedKeys': json['acceptedKeys'],
    'rejectedKeys': json['rejectedKeys'],
    'score': !exists(json, 'score') ? undefined : json['score'],
    'thresholdVersion': !exists(json, 'thresholdVersion') ? undefined : json['thresholdVersion'],
    'draftId': !exists(json, 'draftId') ? undefined : json['draftId'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'undoneAt': !exists(json, 'undoneAt') ? undefined : json['undoneAt'],
    'createdAt': json['createdAt'],
  };
}

export function ListMagicAutoRunDecisionsItemToJSON(value?: ListMagicAutoRunDecisionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

