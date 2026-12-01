import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldAttendantRequestKnowledgeFaqs,
  UpdateWorldAttendantRequestKnowledgeFaqsFromJSON,
  UpdateWorldAttendantRequestKnowledgeFaqsFromJSONTyped,
  UpdateWorldAttendantRequestKnowledgeFaqsToJSON,
} from './UpdateWorldAttendantRequestKnowledgeFaqs.ts';

export interface UpdateWorldAttendantRequestKnowledge {
  listings: boolean;
  policies: boolean;
  faqs: Array<UpdateWorldAttendantRequestKnowledgeFaqs>;
}

export function UpdateWorldAttendantRequestKnowledgeFromJSON(json: any): UpdateWorldAttendantRequestKnowledge {
  return UpdateWorldAttendantRequestKnowledgeFromJSONTyped(json, false);
}

export function UpdateWorldAttendantRequestKnowledgeFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAttendantRequestKnowledge {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listings': json['listings'],
    'policies': json['policies'],
    'faqs': ((json['faqs'] as Array<any>).map(UpdateWorldAttendantRequestKnowledgeFaqsFromJSON)),
  };
}

export function UpdateWorldAttendantRequestKnowledgeToJSON(value?: UpdateWorldAttendantRequestKnowledge | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listings': value.listings,
    'policies': value.policies,
    'faqs': ((value.faqs as Array<any>).map(UpdateWorldAttendantRequestKnowledgeFaqsToJSON)),
  };
}

