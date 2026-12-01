import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingWordRuleResponseDataFieldsItem,
  CreateListingWordRuleResponseDataFieldsItemFromJSON,
  CreateListingWordRuleResponseDataFieldsItemFromJSONTyped,
  CreateListingWordRuleResponseDataFieldsItemToJSON,
} from './CreateListingWordRuleResponseDataFieldsItem.ts';

export interface CreateListingWordRuleResponseData {
  /**
   * A custom rule's uuid, or `default:<key>` for a built-in.
   */
  id: string;
  platform: string;
  pattern: string;
  match: CreateListingWordRuleResponseDataMatchEnum;
  /**
   * [] = every field.
   */
  fields: Array<CreateListingWordRuleResponseDataFieldsItem>;
  severity: CreateListingWordRuleResponseDataSeverityEnum;
  note?: string | null;
  enabled: boolean;
  builtIn: boolean;
}

export enum CreateListingWordRuleResponseDataMatchEnum {
  Word = 'word',
  Regex = 'regex'
}/**
*/
export enum CreateListingWordRuleResponseDataSeverityEnum {
  Warn = 'warn',
  Block = 'block'
}

export function CreateListingWordRuleResponseDataFromJSON(json: any): CreateListingWordRuleResponseData {
  return CreateListingWordRuleResponseDataFromJSONTyped(json, false);
}

export function CreateListingWordRuleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingWordRuleResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platform': json['platform'],
    'pattern': json['pattern'],
    'match': json['match'],
    'fields': ((json['fields'] as Array<any>).map(CreateListingWordRuleResponseDataFieldsItemFromJSON)),
    'severity': json['severity'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'enabled': json['enabled'],
    'builtIn': json['builtIn'],
  };
}

export function CreateListingWordRuleResponseDataToJSON(value?: CreateListingWordRuleResponseData | null): any {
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
    'fields': ((value.fields as Array<any>).map(CreateListingWordRuleResponseDataFieldsItemToJSON)),
    'severity': value.severity,
    'note': value.note,
    'enabled': value.enabled,
    'builtIn': value.builtIn,
  };
}

