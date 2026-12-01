import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOfferRuleResponseDataConfigExclusionsConditionsItem,
  CreateOfferRuleResponseDataConfigExclusionsConditionsItemFromJSON,
  CreateOfferRuleResponseDataConfigExclusionsConditionsItemFromJSONTyped,
  CreateOfferRuleResponseDataConfigExclusionsConditionsItemToJSON,
} from './CreateOfferRuleResponseDataConfigExclusionsConditionsItem.ts';

export interface CreateOfferRuleResponseDataConfigExclusions {
  conditions: Array<CreateOfferRuleResponseDataConfigExclusionsConditionsItem>;
  /**
   * Category names (the listing's categoryName), case-insensitive.
   */
  categories: Array<string>;
  /**
   * Item labels, case-insensitive.
   */
  labels: Array<string>;
  /**
   * Never offer on a listing that went live less than this many hours ago.
   */
  listedWithinHours?: number | null;
  skuContains: Array<string>;
  titleContains: Array<string>;
}

export function CreateOfferRuleResponseDataConfigExclusionsFromJSON(json: any): CreateOfferRuleResponseDataConfigExclusions {
  return CreateOfferRuleResponseDataConfigExclusionsFromJSONTyped(json, false);
}

export function CreateOfferRuleResponseDataConfigExclusionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleResponseDataConfigExclusions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'conditions': ((json['conditions'] as Array<any>).map(CreateOfferRuleResponseDataConfigExclusionsConditionsItemFromJSON)),
    'categories': json['categories'],
    'labels': json['labels'],
    'listedWithinHours': !exists(json, 'listedWithinHours') ? undefined : json['listedWithinHours'],
    'skuContains': json['skuContains'],
    'titleContains': json['titleContains'],
  };
}

export function CreateOfferRuleResponseDataConfigExclusionsToJSON(value?: CreateOfferRuleResponseDataConfigExclusions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'conditions': ((value.conditions as Array<any>).map(CreateOfferRuleResponseDataConfigExclusionsConditionsItemToJSON)),
    'categories': value.categories,
    'labels': value.labels,
    'listedWithinHours': value.listedWithinHours,
    'skuContains': value.skuContains,
    'titleContains': value.titleContains,
  };
}

