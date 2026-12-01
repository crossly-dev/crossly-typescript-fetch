import { exists, mapValues } from '../../runtime.ts';
import {
  ListJobAppraisalsItemAnswerList,
  ListJobAppraisalsItemAnswerListFromJSON,
  ListJobAppraisalsItemAnswerListFromJSONTyped,
  ListJobAppraisalsItemAnswerListToJSON,
} from './ListJobAppraisalsItemAnswerList.ts';

export interface ListJobAppraisalsItem {
  id: string;
  category: string;
  title: string;
  skuId?: string | null;
  note?: string | null;
  bountyCents: number;
  rail: ListJobAppraisalsItemRailEnum;
  status: string;
  closesAt: string;
  createdAt: string;
  answers: number;
  mine: boolean;
  /**
   * Answers: every one to the asker, your own to an appraiser.
   */
  answerList: Array<ListJobAppraisalsItemAnswerList>;
}

export enum ListJobAppraisalsItemRailEnum {
  Cbx = 'cbx',
  Bucks = 'bucks'
}

export function ListJobAppraisalsItemFromJSON(json: any): ListJobAppraisalsItem {
  return ListJobAppraisalsItemFromJSONTyped(json, false);
}

export function ListJobAppraisalsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListJobAppraisalsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'category': json['category'],
    'title': json['title'],
    'skuId': !exists(json, 'skuId') ? undefined : json['skuId'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'bountyCents': json['bountyCents'],
    'rail': json['rail'],
    'status': json['status'],
    'closesAt': json['closesAt'],
    'createdAt': json['createdAt'],
    'answers': json['answers'],
    'mine': json['mine'],
    'answerList': ((json['answerList'] as Array<any>).map(ListJobAppraisalsItemAnswerListFromJSON)),
  };
}

export function ListJobAppraisalsItemToJSON(value?: ListJobAppraisalsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'category': value.category,
    'title': value.title,
    'skuId': value.skuId,
    'note': value.note,
    'bountyCents': value.bountyCents,
    'rail': value.rail,
    'status': value.status,
    'closesAt': value.closesAt,
    'createdAt': value.createdAt,
    'answers': value.answers,
    'mine': value.mine,
    'answerList': ((value.answerList as Array<any>).map(ListJobAppraisalsItemAnswerListToJSON)),
  };
}

