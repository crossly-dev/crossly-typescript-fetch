import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldAttendantResponseDataAttendantKnowledge {
  listings: boolean;
  policies: boolean;
  faqs: Array<{ [key: string]: any; }>;
}

export function GetWorldAttendantResponseDataAttendantKnowledgeFromJSON(json: any): GetWorldAttendantResponseDataAttendantKnowledge {
  return GetWorldAttendantResponseDataAttendantKnowledgeFromJSONTyped(json, false);
}

export function GetWorldAttendantResponseDataAttendantKnowledgeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAttendantKnowledge {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listings': json['listings'],
    'policies': json['policies'],
    'faqs': json['faqs'],
  };
}

export function GetWorldAttendantResponseDataAttendantKnowledgeToJSON(value?: GetWorldAttendantResponseDataAttendantKnowledge | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listings': value.listings,
    'policies': value.policies,
    'faqs': value.faqs,
  };
}

