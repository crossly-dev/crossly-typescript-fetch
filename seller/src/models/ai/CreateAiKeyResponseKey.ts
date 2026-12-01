import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAiKeyResponseKeyCustomConfig,
  CreateAiKeyResponseKeyCustomConfigFromJSON,
  CreateAiKeyResponseKeyCustomConfigFromJSONTyped,
  CreateAiKeyResponseKeyCustomConfigToJSON,
} from './CreateAiKeyResponseKeyCustomConfig.ts';
import {
  CreateAiKeyResponseKeyGrants,
  CreateAiKeyResponseKeyGrantsFromJSON,
  CreateAiKeyResponseKeyGrantsFromJSONTyped,
  CreateAiKeyResponseKeyGrantsToJSON,
} from './CreateAiKeyResponseKeyGrants.ts';

export interface CreateAiKeyResponseKey {
  storefrontId?: string | null;
  customConfig?: CreateAiKeyResponseKeyCustomConfig | null;
  lastTestError?: string | null;
  createdAt: string;
  id: string;
  provider: string;
  label?: string | null;
  ownerKind: CreateAiKeyResponseKeyOwnerKindEnum;
  last4?: string | null;
  status: CreateAiKeyResponseKeyStatusEnum;
  lastTestedAt?: string | null;
  lastUsedAt?: string | null;
  grants: Array<CreateAiKeyResponseKeyGrants>;
}

export enum CreateAiKeyResponseKeyOwnerKindEnum {
  Store = 'store',
  Personal = 'personal'
}/**
*/
export enum CreateAiKeyResponseKeyStatusEnum {
  Ok = 'ok',
  Failing = 'failing',
  Untested = 'untested'
}

export function CreateAiKeyResponseKeyFromJSON(json: any): CreateAiKeyResponseKey {
  return CreateAiKeyResponseKeyFromJSONTyped(json, false);
}

export function CreateAiKeyResponseKeyFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiKeyResponseKey {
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
    'grants': ((json['grants'] as Array<any>).map(CreateAiKeyResponseKeyGrantsFromJSON)),
  };
}

export function CreateAiKeyResponseKeyToJSON(value?: CreateAiKeyResponseKey | null): any {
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
    'grants': ((value.grants as Array<any>).map(CreateAiKeyResponseKeyGrantsToJSON)),
  };
}

