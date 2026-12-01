import { exists, mapValues } from '../../runtime.ts';
import {
  ListMarketingSegmentsItemRulesConditions,
  ListMarketingSegmentsItemRulesConditionsFromJSON,
  ListMarketingSegmentsItemRulesConditionsFromJSONTyped,
  ListMarketingSegmentsItemRulesConditionsToJSON,
} from './ListMarketingSegmentsItemRulesConditions.ts';

export interface ListMarketingSegmentsItemRules {
  match: ListMarketingSegmentsItemRulesMatchEnum;
  conditions: Array<ListMarketingSegmentsItemRulesConditions>;
  /**
   * People added by hand (Customers → Add to segment): customer handles and email addresses, lower-cased.
   */
  includeHandles: Array<string>;
  includeEmails: Array<string>;
}

export enum ListMarketingSegmentsItemRulesMatchEnum {
  All = 'all',
  Any = 'any'
}

export function ListMarketingSegmentsItemRulesFromJSON(json: any): ListMarketingSegmentsItemRules {
  return ListMarketingSegmentsItemRulesFromJSONTyped(json, false);
}

export function ListMarketingSegmentsItemRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingSegmentsItemRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'match': json['match'],
    'conditions': ((json['conditions'] as Array<any>).map(ListMarketingSegmentsItemRulesConditionsFromJSON)),
    'includeHandles': json['includeHandles'],
    'includeEmails': json['includeEmails'],
  };
}

export function ListMarketingSegmentsItemRulesToJSON(value?: ListMarketingSegmentsItemRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'match': value.match,
    'conditions': ((value.conditions as Array<any>).map(ListMarketingSegmentsItemRulesConditionsToJSON)),
    'includeHandles': value.includeHandles,
    'includeEmails': value.includeEmails,
  };
}

