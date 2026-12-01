import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteListingWordRuleResponseDataRuleFieldsItem,
  DeleteListingWordRuleResponseDataRuleFieldsItemFromJSON,
  DeleteListingWordRuleResponseDataRuleFieldsItemFromJSONTyped,
  DeleteListingWordRuleResponseDataRuleFieldsItemToJSON,
} from './DeleteListingWordRuleResponseDataRuleFieldsItem.ts';

export interface DeleteListingWordRuleResponseDataRule {
  /**
   * A custom rule's uuid, or `default:<key>` for a built-in.
   */
  id: string;
  platform: string;
  pattern: string;
  match: DeleteListingWordRuleResponseDataRuleMatchEnum;
  /**
   * [] = every field.
   */
  fields: Array<DeleteListingWordRuleResponseDataRuleFieldsItem>;
  severity: DeleteListingWordRuleResponseDataRuleSeverityEnum;
  note?: string | null;
  enabled: boolean;
  builtIn: boolean;
}

export enum DeleteListingWordRuleResponseDataRuleMatchEnum {
  Word = 'word',
  Regex = 'regex'
}/**
*/
export enum DeleteListingWordRuleResponseDataRuleSeverityEnum {
  Warn = 'warn',
  Block = 'block'
}

export function DeleteListingWordRuleResponseDataRuleFromJSON(json: any): DeleteListingWordRuleResponseDataRule {
  return DeleteListingWordRuleResponseDataRuleFromJSONTyped(json, false);
}

export function DeleteListingWordRuleResponseDataRuleFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteListingWordRuleResponseDataRule {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platform': json['platform'],
    'pattern': json['pattern'],
    'match': json['match'],
    'fields': ((json['fields'] as Array<any>).map(DeleteListingWordRuleResponseDataRuleFieldsItemFromJSON)),
    'severity': json['severity'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'enabled': json['enabled'],
    'builtIn': json['builtIn'],
  };
}

export function DeleteListingWordRuleResponseDataRuleToJSON(value?: DeleteListingWordRuleResponseDataRule | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platform': value.platform,
    'pattern': value.pattern,
    'match': value.match,
    'fields': ((value.fields as Array<any>).map(DeleteListingWordRuleResponseDataRuleFieldsItemToJSON)),
    'severity': value.severity,
    'note': value.note,
    'enabled': value.enabled,
    'builtIn': value.builtIn,
  };
}

