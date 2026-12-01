import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteListingWordRuleResponseDataRule,
  DeleteListingWordRuleResponseDataRuleFromJSON,
  DeleteListingWordRuleResponseDataRuleFromJSONTyped,
  DeleteListingWordRuleResponseDataRuleToJSON,
} from './DeleteListingWordRuleResponseDataRule.ts';

export interface DeleteListingWordRuleResponseData {
  deleted: boolean;
  rule?: DeleteListingWordRuleResponseDataRule | null;
}

export function DeleteListingWordRuleResponseDataFromJSON(json: any): DeleteListingWordRuleResponseData {
  return DeleteListingWordRuleResponseDataFromJSONTyped(json, false);
}

export function DeleteListingWordRuleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteListingWordRuleResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'deleted': json['deleted'],
    'rule': !exists(json, 'rule') ? undefined : DeleteListingWordRuleResponseDataRuleFromJSON(json['rule']),
  };
}

export function DeleteListingWordRuleResponseDataToJSON(value?: DeleteListingWordRuleResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'deleted': value.deleted,
    'rule': DeleteListingWordRuleResponseDataRuleToJSON(value.rule),
  };
}

