import { exists, mapValues } from '../../runtime.ts';
export interface ListJobAppraisalsItemAnswerList {
  id: string;
  valueCents: number;
  note?: string | null;
  accepted: boolean;
  paid: boolean;
  yours: boolean;
}

export function ListJobAppraisalsItemAnswerListFromJSON(json: any): ListJobAppraisalsItemAnswerList {
  return ListJobAppraisalsItemAnswerListFromJSONTyped(json, false);
}

export function ListJobAppraisalsItemAnswerListFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListJobAppraisalsItemAnswerList {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'valueCents': json['valueCents'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'accepted': json['accepted'],
    'paid': json['paid'],
    'yours': json['yours'],
  };
}

export function ListJobAppraisalsItemAnswerListToJSON(value?: ListJobAppraisalsItemAnswerList | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'valueCents': value.valueCents,
    'note': value.note,
    'accepted': value.accepted,
    'paid': value.paid,
    'yours': value.yours,
  };
}

