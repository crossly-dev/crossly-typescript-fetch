import { exists, mapValues } from '../../runtime.ts';
export interface UpdateFieldRuleRequestActionsItem {
  type: string;
  value?: string;
  template?: string;
  separator?: string;
  find?: string;
  replace?: string;
  mode?: UpdateFieldRuleRequestActionsItemModeEnum;
  caseSensitive?: boolean;
  pattern?: string;
  group?: number;
  onNoMatch?: UpdateFieldRuleRequestActionsItemOnNoMatchEnum;
  entries?: Array<{ [key: string]: any; }>;
  match?: UpdateFieldRuleRequestActionsItemMatchEnum;
  /**
   * Used when nothing matched; omit to keep the value as it was.
   */
  fallback?: string;
  max?: number;
  ellipsis?: boolean;
}

export enum UpdateFieldRuleRequestActionsItemModeEnum {
  Literal = 'literal',
  Regex = 'regex',
  Title = 'title',
  Upper = 'upper',
  Lower = 'lower',
  Sentence = 'sentence'
}/**
*/
export enum UpdateFieldRuleRequestActionsItemOnNoMatchEnum {
  Clear = 'clear',
  Keep = 'keep'
}/**
*/
export enum UpdateFieldRuleRequestActionsItemMatchEnum {
  Substring = 'substring',
  Whole = 'whole'
}

export function UpdateFieldRuleRequestActionsItemFromJSON(json: any): UpdateFieldRuleRequestActionsItem {
  return UpdateFieldRuleRequestActionsItemFromJSONTyped(json, false);
}

export function UpdateFieldRuleRequestActionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFieldRuleRequestActionsItem {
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

export function UpdateFieldRuleRequestActionsItemToJSON(value?: UpdateFieldRuleRequestActionsItem | null): any {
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

