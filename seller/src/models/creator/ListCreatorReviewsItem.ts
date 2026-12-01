import { exists, mapValues } from '../../runtime.ts';
export interface ListCreatorReviewsItem {
  kind: ListCreatorReviewsItemKindEnum;
  /**
   * The id the matching admin decision route takes (cosmetic id, MML version id, card game version id).
   */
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'reviewId': json['reviewId'],
    'subjectId': json['subjectId'],
    'subjectName': json['subjectName'],
    'version': !exists(json, 'version') ? undefined : json['version'],
    'state': json['state'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'submittedAt': json['submittedAt'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
  };
}

export function ListCreatorReviewsItemToJSON(value?: ListCreatorReviewsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

