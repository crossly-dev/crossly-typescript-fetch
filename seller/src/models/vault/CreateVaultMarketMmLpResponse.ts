import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketMmLpResponseKey,
  CreateVaultMarketMmLpResponseKeyFromJSON,
  CreateVaultMarketMmLpResponseKeyFromJSONTyped,
  CreateVaultMarketMmLpResponseKeyToJSON,
} from './CreateVaultMarketMmLpResponseKey.ts';

export interface CreateVaultMarketMmLpResponse {
  id: string;
  program: CreateVaultMarketMmLpResponseProgramEnum;
  bookKey: string;
  key?: CreateVaultMarketMmLpResponseKey | null;
  status: string;
  meeting: boolean;
  level?: string | null;
  displayName?: string | null;
  appliedAt: string;
  approvedAt?: string | null;
  revokedAt?: string | null;
  revokeReason?: string | null;
}

export enum CreateVaultMarketMmLpResponseProgramEnum {
  Lp = 'lp',
  Dmm = 'dmm'
}

export function CreateVaultMarketMmLpResponseFromJSON(json: any): CreateVaultMarketMmLpResponse {
  return CreateVaultMarketMmLpResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketMmLpResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketMmLpResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'program': json['program'],
    'bookKey': json['bookKey'],
    'key': !exists(json, 'key') ? undefined : CreateVaultMarketMmLpResponseKeyFromJSON(json['key']),
    'status': json['status'],
    'meeting': json['meeting'],
    'level': !exists(json, 'level') ? undefined : json['level'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'appliedAt': json['appliedAt'],
    'approvedAt': !exists(json, 'approvedAt') ? undefined : json['approvedAt'],
    'revokedAt': !exists(json, 'revokedAt') ? undefined : json['revokedAt'],
    'revokeReason': !exists(json, 'revokeReason') ? undefined : json['revokeReason'],
  };
}

export function CreateVaultMarketMmLpResponseToJSON(value?: CreateVaultMarketMmLpResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'program': value.program,
    'bookKey': value.bookKey,
    'key': CreateVaultMarketMmLpResponseKeyToJSON(value.key),
    'status': value.status,
    'meeting': value.meeting,
    'level': value.level,
    'displayName': value.displayName,
    'appliedAt': value.appliedAt,
    'approvedAt': value.approvedAt,
    'revokedAt': value.revokedAt,
    'revokeReason': value.revokeReason,
  };
}

