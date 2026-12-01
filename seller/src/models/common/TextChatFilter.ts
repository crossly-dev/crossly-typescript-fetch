import { exists, mapValues } from '../../runtime.ts';
export interface TextChatFilter {
  textChat?: boolean | null;
  filter?: TextChatFilterFilterEnum;
}

export enum TextChatFilterFilterEnum {
  Standard = 'standard',
  Strict = 'strict'
}

export function TextChatFilterFromJSON(json: any): TextChatFilter {
  return TextChatFilterFromJSONTyped(json, false);
}

export function TextChatFilterFromJSONTyped(json: any, ignoreDiscriminator: boolean): TextChatFilter {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'textChat': !exists(json, 'textChat') ? undefined : json['textChat'],
    'filter': !exists(json, 'filter') ? undefined : json['filter'],
  };
}

export function TextChatFilterToJSON(value?: TextChatFilter | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'textChat': value.textChat,
    'filter': value.filter,
  };
}

