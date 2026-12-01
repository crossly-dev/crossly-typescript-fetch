import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldJobResponseDataAppraisals {
  id: string;
  category: string;
  title: string;
  skuId?: string | null;
  note?: string | null;
  bountyCents: number;
  rail: GetWorldJobResponseDataAppraisalsRailEnum;
  status: string;
  closesAt: string;
  createdAt: string;
  answers: number;
  mine: boolean;
  /**
   * Answers: every one to the asker, your own to an appraiser.
   */
  answerList: Array<{ [key: string]: any; }>;
}

export enum GetWorldJobResponseDataAppraisalsRailEnum {
  Cbx = 'cbx',
  Bucks = 'bucks'
}

export function GetWorldJobResponseDataAppraisalsFromJSON(json: any): GetWorldJobResponseDataAppraisals {
  return GetWorldJobResponseDataAppraisalsFromJSONTyped(json, false);
}

export function GetWorldJobResponseDataAppraisalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldJobResponseDataAppraisals {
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
    'answerList': json['answerList'],
  };
}

export function GetWorldJobResponseDataAppraisalsToJSON(value?: GetWorldJobResponseDataAppraisals | null): any {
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
    'answerList': value.answerList,
  };
}

