import { exists, mapValues } from '../../runtime.ts';
export interface GetEmailEventResponseDataMailbox {
  id: string;
  provider: string;
  email: string;
  label?: string | null;
  host?: string | null;
  port?: number | null;
  imapPreset?: string | null;
  storefrontId?: string | null;
  isActive: boolean;
  paused: boolean;
  pausedAt?: string | null;
  /**
   * null = every marketplace Crossly reads email from.
   */
  watchedPlatforms?: Array<string> | null;
  health: GetEmailEventResponseDataMailboxHealthEnum;
  /**
   * A sentence of ours (never the server's text), null when healthy.
   */
  healthMessage?: string | null;
  needsReconnect: boolean;
  /**
   * Push notifications live (Gmail Pub/Sub, Outlook Graph); else polled every 10 minutes.
   */
  push: boolean;
  lastSyncedAt?: string | null;
  lastScanAt?: string | null;
  lastScanFound?: number | null;
  lastErrorAt?: string | null;
  createdAt?: string | null;
}

export enum GetEmailEventResponseDataMailboxHealthEnum {
  Paused = 'paused',
  Ok = 'ok',
  Trouble = 'trouble',
  NeedsReconnect = 'needs_reconnect'
}

export function GetEmailEventResponseDataMailboxFromJSON(json: any): GetEmailEventResponseDataMailbox {
  return GetEmailEventResponseDataMailboxFromJSONTyped(json, false);
}

export function GetEmailEventResponseDataMailboxFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEmailEventResponseDataMailbox {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'provider': json['provider'],
    'email': json['email'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'host': !exists(json, 'host') ? undefined : json['host'],
    'port': !exists(json, 'port') ? undefined : json['port'],
    'imapPreset': !exists(json, 'imapPreset') ? undefined : json['imapPreset'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'isActive': json['isActive'],
    'paused': json['paused'],
    'pausedAt': !exists(json, 'pausedAt') ? undefined : json['pausedAt'],
    'watchedPlatforms': !exists(json, 'watchedPlatforms') ? undefined : json['watchedPlatforms'],
    'health': json['health'],
    'healthMessage': !exists(json, 'healthMessage') ? undefined : json['healthMessage'],
    'needsReconnect': json['needsReconnect'],
    'push': json['push'],
    'lastSyncedAt': !exists(json, 'lastSyncedAt') ? undefined : json['lastSyncedAt'],
    'lastScanAt': !exists(json, 'lastScanAt') ? undefined : json['lastScanAt'],
    'lastScanFound': !exists(json, 'lastScanFound') ? undefined : json['lastScanFound'],
    'lastErrorAt': !exists(json, 'lastErrorAt') ? undefined : json['lastErrorAt'],
    'createdAt': !exists(json, 'createdAt') ? undefined : json['createdAt'],
  };
}

export function GetEmailEventResponseDataMailboxToJSON(value?: GetEmailEventResponseDataMailbox | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'provider': value.provider,
    'email': value.email,
    'label': value.label,
    'host': value.host,
    'port': value.port,
    'imapPreset': value.imapPreset,
    'storefrontId': value.storefrontId,
    'isActive': value.isActive,
    'paused': value.paused,
    'pausedAt': value.pausedAt,
    'watchedPlatforms': value.watchedPlatforms,
    'health': value.health,
    'healthMessage': value.healthMessage,
    'needsReconnect': value.needsReconnect,
    'push': value.push,
    'lastSyncedAt': value.lastSyncedAt,
    'lastScanAt': value.lastScanAt,
    'lastScanFound': value.lastScanFound,
    'lastErrorAt': value.lastErrorAt,
    'createdAt': value.createdAt,
  };
}

