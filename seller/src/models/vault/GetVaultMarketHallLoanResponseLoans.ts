import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketHallLoanResponseNext,
  CreateVaultMarketHallLoanResponseNextFromJSON,
  CreateVaultMarketHallLoanResponseNextFromJSONTyped,
  CreateVaultMarketHallLoanResponseNextToJSON,
} from './CreateVaultMarketHallLoanResponseNext.ts';
import {
  GetVaultMarketHallLoanResponseLoansBadge,
  GetVaultMarketHallLoanResponseLoansBadgeFromJSON,
  GetVaultMarketHallLoanResponseLoansBadgeFromJSONTyped,
  GetVaultMarketHallLoanResponseLoansBadgeToJSON,
} from './GetVaultMarketHallLoanResponseLoansBadge.ts';

export interface GetVaultMarketHallLoanResponseLoans {
  id: string;
  vaultItemId: string;
  skuId: string;
  name: string;
  imageUrl?: string | null;
  grade?: string | null;
  credit: GetVaultMarketHallLoanResponseLoansCreditEnum;
  status: GetVaultMarketHallLoanResponseLoansStatusEnum;
  endedReason?: GetVaultMarketHallLoanResponseLoansEndedReasonEnum;
  since: string;
  endedAt?: string | null;
  onShowNow: boolean;
  showingUntil?: string | null;
  exhibitions: number;
  next: CreateVaultMarketHallLoanResponseNext;
  badge?: GetVaultMarketHallLoanResponseLoansBadge | null;
}

export enum GetVaultMarketHallLoanResponseLoansCreditEnum {
  nameOption = 'name',
  anonymous = 'anonymous'
}/**
*/
export enum GetVaultMarketHallLoanResponseLoansStatusEnum {
  Active = 'active',
  Ended = 'ended',
  Ending = 'ending'
}/**
*/
export enum GetVaultMarketHallLoanResponseLoansEndedReasonEnum {
  OptedOut = 'opted_out',
  UnitLeft = 'unit_left'
}

export function GetVaultMarketHallLoanResponseLoansFromJSON(json: any): GetVaultMarketHallLoanResponseLoans {
  return GetVaultMarketHallLoanResponseLoansFromJSONTyped(json, false);
}

export function GetVaultMarketHallLoanResponseLoansFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHallLoanResponseLoans {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'vaultItemId': json['vaultItemId'],
    'skuId': json['skuId'],
    'name': json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'grade': !exists(json, 'grade') ? undefined : json['grade'],
    'credit': json['credit'],
    'status': json['status'],
    'endedReason': !exists(json, 'endedReason') ? undefined : json['endedReason'],
    'since': json['since'],
    'endedAt': !exists(json, 'endedAt') ? undefined : json['endedAt'],
    'onShowNow': json['onShowNow'],
    'showingUntil': !exists(json, 'showingUntil') ? undefined : json['showingUntil'],
    'exhibitions': json['exhibitions'],
    'next': CreateVaultMarketHallLoanResponseNextFromJSON(json['next']),
    'badge': !exists(json, 'badge') ? undefined : GetVaultMarketHallLoanResponseLoansBadgeFromJSON(json['badge']),
  };
}

export function GetVaultMarketHallLoanResponseLoansToJSON(value?: GetVaultMarketHallLoanResponseLoans | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'vaultItemId': value.vaultItemId,
    'skuId': value.skuId,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'grade': value.grade,
    'credit': value.credit,
    'status': value.status,
    'endedReason': value.endedReason,
    'since': value.since,
    'endedAt': value.endedAt,
    'onShowNow': value.onShowNow,
    'showingUntil': value.showingUntil,
    'exhibitions': value.exhibitions,
    'next': CreateVaultMarketHallLoanResponseNextToJSON(value.next),
    'badge': GetVaultMarketHallLoanResponseLoansBadgeToJSON(value.badge),
  };
}

