import { exists, mapValues } from '../../runtime.ts';
export interface ListEmailProvidersItem {
  id: string;
  provider: string;
  providerLabel: string;
  label: string;
  fromEmail: string;
  fromName?: string | null;
  replyTo?: string | null;
  configPreview: { [key: string]: any; };
  isDefault: boolean;
  lastTestedAt?: Date | null;
  lastTestOk?: boolean | null;
  /**
   * A sanitized line (spec SE4), never the provider's own text.
   */
  lastTestError?: string | null;
  storefrontId?: string | null;
  lastUsedAt?: Date | null;
  /**
   * What it sends (migration 1483; store-send.ts EMAIL_SENDER_USES): lookbooks, and on request invoices, receipts.
   */
  uses: Array<string>;
  createdAt: Date;
}

export function ListEmailProvidersItemFromJSON(json: any): ListEmailProvidersItem {
  return ListEmailProvidersItemFromJSONTyped(json, false);
}

export function ListEmailProvidersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListEmailProvidersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'provider': json['provider'],
    'providerLabel': json['providerLabel'],
    'label': json['label'],
    'fromEmail': json['fromEmail'],
    'fromName': !exists(json, 'fromName') ? undefined : json['fromName'],
    'replyTo': !exists(json, 'replyTo') ? undefined : json['replyTo'],
    'configPreview': json['configPreview'],
    'isDefault': json['isDefault'],
    'lastTestedAt': !exists(json, 'lastTestedAt') ? undefined : (json['lastTestedAt'] === null ? null : new Date(json['lastTestedAt'])),
    'lastTestOk': !exists(json, 'lastTestOk') ? undefined : json['lastTestOk'],
    'lastTestError': !exists(json, 'lastTestError') ? undefined : json['lastTestError'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'lastUsedAt': !exists(json, 'lastUsedAt') ? undefined : (json['lastUsedAt'] === null ? null : new Date(json['lastUsedAt'])),
    'uses': json['uses'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ListEmailProvidersItemToJSON(value?: ListEmailProvidersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'provider': value.provider,
    'providerLabel': value.providerLabel,
    'label': value.label,
    'fromEmail': value.fromEmail,
    'fromName': value.fromName,
    'replyTo': value.replyTo,
    'configPreview': value.configPreview,
    'isDefault': value.isDefault,
    'lastTestedAt': value.lastTestedAt === undefined ? undefined : (value.lastTestedAt === null ? null : value.lastTestedAt.toISOString()),
    'lastTestOk': value.lastTestOk,
    'lastTestError': value.lastTestError,
    'storefrontId': value.storefrontId,
    'lastUsedAt': value.lastUsedAt === undefined ? undefined : (value.lastUsedAt === null ? null : value.lastUsedAt.toISOString()),
    'uses': value.uses,
    'createdAt': (value.createdAt.toISOString()),
  };
}

