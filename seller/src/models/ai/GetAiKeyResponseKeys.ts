import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAiKeyResponseKeyCustomConfig,
  CreateAiKeyResponseKeyCustomConfigFromJSON,
  CreateAiKeyResponseKeyCustomConfigFromJSONTyped,
  CreateAiKeyResponseKeyCustomConfigToJSON,
} from './CreateAiKeyResponseKeyCustomConfig.ts';

export interface GetAiKeyResponseKeys {
  storefrontId?: string | null;
  customConfig?: CreateAiKeyResponseKeyCustomConfig | null;
  lastTestError?: string | null;
  createdAt: string;
  id: string;
  provider: string;
  label?: string | null;
  ownerKind: GetAiKeyResponseKeysOwnerKindEnum;
  last4?: string | null;
  status: GetAiKeyResponseKeysStatusEnum;
  lastTestedAt?: string | null;
  lastUsedAt?: string | null;
  grants: Array<{ [key: string]: any; }>;
}

export enum GetAiKeyResponseKeysOwnerKindEnum {
  Store = 'store',
  Personal = 'personal'
}/**
*/
export enum GetAiKeyResponseKeysStatusEnum {
  Ok = 'ok',
  Failing = 'failing',
  Untested = 'untested'
}

export function GetAiKeyResponseKeysFromJSON(json: any): GetAiKeyResponseKeys {
  return GetAiKeyResponseKeysFromJSONTyped(json, false);
}

export function GetAiKeyResponseKeysFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiKeyResponseKeys {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'customConfig': !exists(json, 'customConfig') ? undefined : CreateAiKeyResponseKeyCustomConfigFromJSON(json['customConfig']),
    'lastTestError': !exists(json, 'lastTestError') ? undefined : json['lastTestError'],
    'createdAt': json['createdAt'],
    'id': json['id'],
    'provider': json['provider'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'ownerKind': json['ownerKind'],
    'last4': !exists(json, 'last4') ? undefined : json['last4'],
    'status': json['status'],
    'lastTestedAt': !exists(json, 'lastTestedAt') ? undefined : json['lastTestedAt'],
    'lastUsedAt': !exists(json, 'lastUsedAt') ? undefined : json['lastUsedAt'],
    'grants': json['grants'],
  };
}

export function GetAiKeyResponseKeysToJSON(value?: GetAiKeyResponseKeys | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
    'customConfig': CreateAiKeyResponseKeyCustomConfigToJSON(value.customConfig),
    'lastTestError': value.lastTestError,
    'createdAt': value.createdAt,
    'id': value.id,
    'provider': value.provider,
    'label': value.label,
    'ownerKind': value.ownerKind,
    'last4': value.last4,
    'status': value.status,
    'lastTestedAt': value.lastTestedAt,
    'lastUsedAt': value.lastUsedAt,
    'grants': value.grants,
  };
}

