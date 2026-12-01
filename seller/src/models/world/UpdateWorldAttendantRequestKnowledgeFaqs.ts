import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldAttendantRequestKnowledgeFaqs {
  q: string;
  a: string;
}

export function UpdateWorldAttendantRequestKnowledgeFaqsFromJSON(json: any): UpdateWorldAttendantRequestKnowledgeFaqs {
  return UpdateWorldAttendantRequestKnowledgeFaqsFromJSONTyped(json, false);
}

export function UpdateWorldAttendantRequestKnowledgeFaqsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAttendantRequestKnowledgeFaqs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'q': json['q'],
    'a': json['a'],
  };
}

export function UpdateWorldAttendantRequestKnowledgeFaqsToJSON(value?: UpdateWorldAttendantRequestKnowledgeFaqs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'q': value.q,
    'a': value.a,
  };
}

