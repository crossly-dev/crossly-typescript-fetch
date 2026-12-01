import { exists, mapValues } from '../../runtime.ts';
export interface CreateWebhookRequest {
  kind?: CreateWebhookRequestKindEnum;
  url?: string;
  botToken?: string;
  chatId?: string;
  channel?: string;
  /**
   * json only: extra request headers (e.g. Authorization) sent with notify.* calls and http.request credentials.
   */
  headers?: { [key: string]: any; };
  events?: Array<string>;
  description?: string;
  name?: string;
  /**
   * false = automation only (selectable by notify.* steps, hears no events).
   */
  eventDelivery?: boolean;
}

export enum CreateWebhookRequestKindEnum {
  Json = 'json',
  Teams = 'teams',
  Discord = 'discord',
  Slack = 'slack',
  Telegram = 'telegram',
  GoogleChat = 'google_chat',
  Mattermost = 'mattermost',
  Basecamp = 'basecamp',
  Zapier = 'zapier'
}

export function CreateWebhookRequestFromJSON(json: any): CreateWebhookRequest {
  return CreateWebhookRequestFromJSONTyped(json, false);
}

export function CreateWebhookRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWebhookRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': !exists(json, 'kind') ? undefined : json['kind'],
    'url': !exists(json, 'url') ? undefined : json['url'],
    'botToken': !exists(json, 'botToken') ? undefined : json['botToken'],
    'chatId': !exists(json, 'chatId') ? undefined : json['chatId'],
    'channel': !exists(json, 'channel') ? undefined : json['channel'],
    'headers': !exists(json, 'headers') ? undefined : json['headers'],
    'events': !exists(json, 'events') ? undefined : json['events'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'eventDelivery': !exists(json, 'eventDelivery') ? undefined : json['eventDelivery'],
  };
}

export function CreateWebhookRequestToJSON(value?: CreateWebhookRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'url': value.url,
    'botToken': value.botToken,
    'chatId': value.chatId,
    'channel': value.channel,
    'headers': value.headers,
    'events': value.events,
    'description': value.description,
    'name': value.name,
    'eventDelivery': value.eventDelivery,
  };
}

