import { exists, mapValues } from '../../runtime.ts';
import {
  ListWebhookTypesItemFields,
  ListWebhookTypesItemFieldsFromJSON,
  ListWebhookTypesItemFieldsFromJSONTyped,
  ListWebhookTypesItemFieldsToJSON,
} from './ListWebhookTypesItemFields.ts';

export interface ListWebhookTypesItem {
  id: ListWebhookTypesItemIdEnum;
  label: string;
  blurb: string;
  /**
   * Signed with Crossly-Signature (HMAC SHA-256). Chat types are not: their URL is the secret.
   */
  signs: boolean;
  /**
   * 'event' = the raw JSON envelope; 'message' = a chat message built from a title + text.
   */
  body: ListWebhookTypesItemBodyEnum;
  /**
   * The host a pasted URL must be on (null = any https URL, private networks refused by the delivery guard).
   */
  hosts?: Array<string> | null;
  /**
   * The URL path a pasted address must match, as a RegExp source (kept a string so the meta serializes).
   */
  pathPattern?: string | null;
  /**
   * What to tell the seller when the address is not of this type (default: names the hosts).
   */
  urlError?: string | null;
  fields: Array<ListWebhookTypesItemFields>;
  helpUrl?: string | null;
}

export enum ListWebhookTypesItemIdEnum {
  Json = 'json',
  Teams = 'teams',
  Discord = 'discord',
  Slack = 'slack',
  Telegram = 'telegram',
  GoogleChat = 'google_chat',
  Mattermost = 'mattermost',
  Basecamp = 'basecamp',
  Zapier = 'zapier'
}/**
*/
export enum ListWebhookTypesItemBodyEnum {
  Message = 'message',
  Event = 'event'
}

export function ListWebhookTypesItemFromJSON(json: any): ListWebhookTypesItem {
  return ListWebhookTypesItemFromJSONTyped(json, false);
}

export function ListWebhookTypesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWebhookTypesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'blurb': json['blurb'],
    'signs': json['signs'],
    'body': json['body'],
    'hosts': !exists(json, 'hosts') ? undefined : json['hosts'],
    'pathPattern': !exists(json, 'pathPattern') ? undefined : json['pathPattern'],
    'urlError': !exists(json, 'urlError') ? undefined : json['urlError'],
    'fields': ((json['fields'] as Array<any>).map(ListWebhookTypesItemFieldsFromJSON)),
    'helpUrl': !exists(json, 'helpUrl') ? undefined : json['helpUrl'],
  };
}

export function ListWebhookTypesItemToJSON(value?: ListWebhookTypesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'blurb': value.blurb,
    'signs': value.signs,
    'body': value.body,
    'hosts': value.hosts,
    'pathPattern': value.pathPattern,
    'urlError': value.urlError,
    'fields': ((value.fields as Array<any>).map(ListWebhookTypesItemFieldsToJSON)),
    'helpUrl': value.helpUrl,
  };
}

