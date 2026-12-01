import { exists, mapValues } from '../../runtime.ts';
export interface CreateFieldRuleRequestActionsItem {
  type: string;
  value?: string;
  template?: string;
  separator?: string;
  find?: string;
  replace?: string;
  mode?: CreateFieldRuleRequestActionsItemModeEnum;
  caseSensitive?: boolean;
  pattern?: string;
  group?: number;
  onNoMatch?: CreateFieldRuleRequestActionsItemOnNoMatchEnum;
  entries?: Array<{ [key: string]: any; }>;
  match?: CreateFieldRuleRequestActionsItemMatchEnum;
  /**
   * Used when nothing matched; omit to keep the value as it was.
   */
  fallback?: string;
  max?: number;
  ellipsis?: boolean;
}

export enum CreateFieldRuleRequestActionsItemModeEnum {
  Literal = 'literal',
  Regex = 'regex',
  Title = 'title',
  Upper = 'upper',
  Lower = 'lower',
  Sentence = 'sentence'
}/**
*/
export enum CreateFieldRuleRequestActionsItemOnNoMatchEnum {
  Clear = 'clear',
  Keep = 'keep'
}/**
*/
export enum CreateFieldRuleRequestActionsItemMatchEnum {
  Substring = 'substring',
  Whole = 'whole'
}

export function CreateFieldRuleRequestActionsItemFromJSON(json: any): CreateFieldRuleRequestActionsItem {
  return CreateFieldRuleRequestActionsItemFromJSONTyped(json, false);
}

export function CreateFieldRuleRequestActionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRuleRequestActionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'value': !exists(json, 'value') ? undefined : json['value'],
    'template': !exists(json, 'template') ? undefined : json['template'],
    'separator': !exists(json, 'separator') ? undefined : json['separator'],
    'find': !exists(json, 'find') ? undefined : json['find'],
    'replace': !exists(json, 'replace') ? undefined : json['replace'],
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
    'caseSensitive': !exists(json, 'caseSensitive') ? undefined : json['caseSensitive'],
    'pattern': !exists(json, 'pattern') ? undefined : json['pattern'],
    'group': !exists(json, 'group') ? undefined : json['group'],
    'onNoMatch': !exists(json, 'onNoMatch') ? undefined : json['onNoMatch'],
    'entries': !exists(json, 'entries') ? undefined : json['entries'],
    'match': !exists(json, 'match') ? undefined : json['match'],
    'fallback': !exists(json, 'fallback') ? undefined : json['fallback'],
    'max': !exists(json, 'max') ? undefined : json['max'],
    'ellipsis': !exists(json, 'ellipsis') ? undefined : json['ellipsis'],
  };
}

export function CreateFieldRuleRequestActionsItemToJSON(value?: CreateFieldRuleRequestActionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'type': value.type,
    'value': value.value,
    'template': value.template,
    'separator': value.separator,
    'find': value.find,
    'replace': value.replace,
    'mode': value.mode,
    'caseSensitive': value.caseSensitive,
    'pattern': value.pattern,
    'group': value.group,
    'onNoMatch': value.onNoMatch,
    'entries': value.entries,
    'match': value.match,
    'fallback': value.fallback,
    'max': value.max,
    'ellipsis': value.ellipsis,
  };
}

