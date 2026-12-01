import { exists, mapValues } from '../../runtime.ts';
import {
  ListMarketingSegmentsItemRules,
  ListMarketingSegmentsItemRulesFromJSON,
  ListMarketingSegmentsItemRulesFromJSONTyped,
  ListMarketingSegmentsItemRulesToJSON,
} from './ListMarketingSegmentsItemRules.ts';

export interface ListMarketingSegmentsItem {
  id: string;
  name: string;
  rules: ListMarketingSegmentsItemRules;
  /**
   * Members at the last count (the list's figure); the editor's live count is POST …/preview.
   */
  memberCount?: number | null;
  countedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export function ListMarketingSegmentsItemFromJSON(json: any): ListMarketingSegmentsItem {
  return ListMarketingSegmentsItemFromJSONTyped(json, false);
}

export function ListMarketingSegmentsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingSegmentsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'rules': ListMarketingSegmentsItemRulesFromJSON(json['rules']),
    'memberCount': !exists(json, 'memberCount') ? undefined : json['memberCount'],
    'countedAt': !exists(json, 'countedAt') ? undefined : json['countedAt'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListMarketingSegmentsItemToJSON(value?: ListMarketingSegmentsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'rules': ListMarketingSegmentsItemRulesToJSON(value.rules),
    'memberCount': value.memberCount,
    'countedAt': value.countedAt,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

