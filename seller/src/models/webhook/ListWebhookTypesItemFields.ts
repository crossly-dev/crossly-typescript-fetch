import { exists, mapValues } from '../../runtime.ts';
export interface ListWebhookTypesItemFields {
  key: ListWebhookTypesItemFieldsKeyEnum;
  label: string;
  /**
   * Stored encrypted (destination_secret_enc) and never echoed back.
   */
  secret?: boolean | null;
  required: boolean;
  placeholder?: string | null;
  /**
   * One line under the field: where to find the value.
   */
  hint?: string | null;
}

export enum ListWebhookTypesItemFieldsKeyEnum {
  Username = 'username',
  Channel = 'channel',
  Url = 'url',
  ChatId = 'chatId',
  BotToken = 'botToken'
}

export function ListWebhookTypesItemFieldsFromJSON(json: any): ListWebhookTypesItemFields {
  return ListWebhookTypesItemFieldsFromJSONTyped(json, false);
}

export function ListWebhookTypesItemFieldsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWebhookTypesItemFields {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'secret': !exists(json, 'secret') ? undefined : json['secret'],
    'required': json['required'],
    'placeholder': !exists(json, 'placeholder') ? undefined : json['placeholder'],
    'hint': !exists(json, 'hint') ? undefined : json['hint'],
  };
}

export function ListWebhookTypesItemFieldsToJSON(value?: ListWebhookTypesItemFields | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'secret': value.secret,
    'required': value.required,
    'placeholder': value.placeholder,
    'hint': value.hint,
  };
}

