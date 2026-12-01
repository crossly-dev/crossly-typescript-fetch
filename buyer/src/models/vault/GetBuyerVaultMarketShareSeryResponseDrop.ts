import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareSeryResponseDrop {
  dropAt?: string | null;
  earlyOpensAt?: string | null;
  myEarlyOpensAt?: string | null;
  earlyAccessMinutes: number;
  allocationMode: GetBuyerVaultMarketShareSeryResponseDropAllocationModeEnum;
  allocationText: string;
  perPersonCapShares?: number | null;
  windowEndsAt?: string | null;
  allocatedAt?: string | null;
  lotterySeed?: string | null;
  phase: GetBuyerVaultMarketShareSeryResponseDropPhaseEnum;
  countdownTo?: string | null;
  countdownLabel?: string | null;
  watchers: number;
  requestedShares?: number | null;
  oversubscribedBps?: number | null;
  notifyMe: boolean;
  onWaitlist: boolean;
  priceNote: string;
}

export enum GetBuyerVaultMarketShareSeryResponseDropAllocationModeEnum {
  Fcfs = 'fcfs',
  ProRata = 'pro_rata',
  Lottery = 'lottery'
}/**
*/
export enum GetBuyerVaultMarketShareSeryResponseDropPhaseEnum {
  Open = 'open',
  Closed = 'closed',
  Requests = 'requests',
  EarlyAccess = 'early_access',
  Announced = 'announced'
}

export function GetBuyerVaultMarketShareSeryResponseDropFromJSON(json: any): GetBuyerVaultMarketShareSeryResponseDrop {
  return GetBuyerVaultMarketShareSeryResponseDropFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryResponseDropFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponseDrop {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dropAt': !exists(json, 'dropAt') ? undefined : json['dropAt'],
    'earlyOpensAt': !exists(json, 'earlyOpensAt') ? undefined : json['earlyOpensAt'],
    'myEarlyOpensAt': !exists(json, 'myEarlyOpensAt') ? undefined : json['myEarlyOpensAt'],
    'earlyAccessMinutes': json['earlyAccessMinutes'],
    'allocationMode': json['allocationMode'],
    'allocationText': json['allocationText'],
    'perPersonCapShares': !exists(json, 'perPersonCapShares') ? undefined : json['perPersonCapShares'],
    'windowEndsAt': !exists(json, 'windowEndsAt') ? undefined : json['windowEndsAt'],
    'allocatedAt': !exists(json, 'allocatedAt') ? undefined : json['allocatedAt'],
    'lotterySeed': !exists(json, 'lotterySeed') ? undefined : json['lotterySeed'],
    'phase': json['phase'],
    'countdownTo': !exists(json, 'countdownTo') ? undefined : json['countdownTo'],
    'countdownLabel': !exists(json, 'countdownLabel') ? undefined : json['countdownLabel'],
    'watchers': json['watchers'],
    'requestedShares': !exists(json, 'requestedShares') ? undefined : json['requestedShares'],
    'oversubscribedBps': !exists(json, 'oversubscribedBps') ? undefined : json['oversubscribedBps'],
    'notifyMe': json['notifyMe'],
    'onWaitlist': json['onWaitlist'],
    'priceNote': json['priceNote'],
  };
}

export function GetBuyerVaultMarketShareSeryResponseDropToJSON(value?: GetBuyerVaultMarketShareSeryResponseDrop | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'dropAt': value.dropAt,
    'earlyOpensAt': value.earlyOpensAt,
    'myEarlyOpensAt': value.myEarlyOpensAt,
    'earlyAccessMinutes': value.earlyAccessMinutes,
    'allocationMode': value.allocationMode,
    'allocationText': value.allocationText,
    'perPersonCapShares': value.perPersonCapShares,
    'windowEndsAt': value.windowEndsAt,
    'allocatedAt': value.allocatedAt,
    'lotterySeed': value.lotterySeed,
    'phase': value.phase,
    'countdownTo': value.countdownTo,
    'countdownLabel': value.countdownLabel,
    'watchers': value.watchers,
    'requestedShares': value.requestedShares,
    'oversubscribedBps': value.oversubscribedBps,
    'notifyMe': value.notifyMe,
    'onWaitlist': value.onWaitlist,
    'priceNote': value.priceNote,
  };
}

