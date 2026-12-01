import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketPaperResponseLeaderboard,
  GetVaultMarketPaperResponseLeaderboardFromJSON,
  GetVaultMarketPaperResponseLeaderboardFromJSONTyped,
  GetVaultMarketPaperResponseLeaderboardToJSON,
} from './GetVaultMarketPaperResponseLeaderboard.ts';
import {
  GetVaultMarketPaperResponsePositions,
  GetVaultMarketPaperResponsePositionsFromJSON,
  GetVaultMarketPaperResponsePositionsFromJSONTyped,
  GetVaultMarketPaperResponsePositionsToJSON,
} from './GetVaultMarketPaperResponsePositions.ts';
import {
  GetVaultMarketPaperResponseRecentFills,
  GetVaultMarketPaperResponseRecentFillsFromJSON,
  GetVaultMarketPaperResponseRecentFillsFromJSONTyped,
  GetVaultMarketPaperResponseRecentFillsToJSON,
} from './GetVaultMarketPaperResponseRecentFills.ts';
import {
  GetVaultMarketPaperResponseWeek,
  GetVaultMarketPaperResponseWeekFromJSON,
  GetVaultMarketPaperResponseWeekFromJSONTyped,
  GetVaultMarketPaperResponseWeekToJSON,
} from './GetVaultMarketPaperResponseWeek.ts';
import {
  GetVaultMarketPaperResponseWorkingOrders,
  GetVaultMarketPaperResponseWorkingOrdersFromJSON,
  GetVaultMarketPaperResponseWorkingOrdersFromJSONTyped,
  GetVaultMarketPaperResponseWorkingOrdersToJSON,
} from './GetVaultMarketPaperResponseWorkingOrders.ts';

export interface GetVaultMarketPaperResponse {
  shortLabel: string;
  startingCents: number;
  cashCents: number;
  reservedCents: number;
  buyingPowerCents: number;
  positionsValueCents: number;
  equityCents: number;
  pnlCents: number;
  returnBps?: number | null;
  realizedCents: number;
  positions: Array<GetVaultMarketPaperResponsePositions>;
  closed: Array<GetVaultMarketPaperResponsePositions>;
  workingOrders: Array<GetVaultMarketPaperResponseWorkingOrders>;
  recentFills: Array<GetVaultMarketPaperResponseRecentFills>;
  epoch: number;
  resets: number;
  lastResetAt?: string | null;
  nextResetAt?: string | null;
  leaderboard: GetVaultMarketPaperResponseLeaderboard;
  week: GetVaultMarketPaperResponseWeek;
  playMoney: boolean;
  label: string;
}

export function GetVaultMarketPaperResponseFromJSON(json: any): GetVaultMarketPaperResponse {
  return GetVaultMarketPaperResponseFromJSONTyped(json, false);
}

export function GetVaultMarketPaperResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPaperResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shortLabel': json['shortLabel'],
    'startingCents': json['startingCents'],
    'cashCents': json['cashCents'],
    'reservedCents': json['reservedCents'],
    'buyingPowerCents': json['buyingPowerCents'],
    'positionsValueCents': json['positionsValueCents'],
    'equityCents': json['equityCents'],
    'pnlCents': json['pnlCents'],
    'returnBps': !exists(json, 'returnBps') ? undefined : json['returnBps'],
    'realizedCents': json['realizedCents'],
    'positions': ((json['positions'] as Array<any>).map(GetVaultMarketPaperResponsePositionsFromJSON)),
    'closed': ((json['closed'] as Array<any>).map(GetVaultMarketPaperResponsePositionsFromJSON)),
    'workingOrders': ((json['workingOrders'] as Array<any>).map(GetVaultMarketPaperResponseWorkingOrdersFromJSON)),
    'recentFills': ((json['recentFills'] as Array<any>).map(GetVaultMarketPaperResponseRecentFillsFromJSON)),
    'epoch': json['epoch'],
    'resets': json['resets'],
    'lastResetAt': !exists(json, 'lastResetAt') ? undefined : json['lastResetAt'],
    'nextResetAt': !exists(json, 'nextResetAt') ? undefined : json['nextResetAt'],
    'leaderboard': GetVaultMarketPaperResponseLeaderboardFromJSON(json['leaderboard']),
    'week': GetVaultMarketPaperResponseWeekFromJSON(json['week']),
    'playMoney': json['playMoney'],
    'label': json['label'],
  };
}

export function GetVaultMarketPaperResponseToJSON(value?: GetVaultMarketPaperResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shortLabel': value.shortLabel,
    'startingCents': value.startingCents,
    'cashCents': value.cashCents,
    'reservedCents': value.reservedCents,
    'buyingPowerCents': value.buyingPowerCents,
    'positionsValueCents': value.positionsValueCents,
    'equityCents': value.equityCents,
    'pnlCents': value.pnlCents,
    'returnBps': value.returnBps,
    'realizedCents': value.realizedCents,
    'positions': ((value.positions as Array<any>).map(GetVaultMarketPaperResponsePositionsToJSON)),
    'closed': ((value.closed as Array<any>).map(GetVaultMarketPaperResponsePositionsToJSON)),
    'workingOrders': ((value.workingOrders as Array<any>).map(GetVaultMarketPaperResponseWorkingOrdersToJSON)),
    'recentFills': ((value.recentFills as Array<any>).map(GetVaultMarketPaperResponseRecentFillsToJSON)),
    'epoch': value.epoch,
    'resets': value.resets,
    'lastResetAt': value.lastResetAt,
    'nextResetAt': value.nextResetAt,
    'leaderboard': GetVaultMarketPaperResponseLeaderboardToJSON(value.leaderboard),
    'week': GetVaultMarketPaperResponseWeekToJSON(value.week),
    'playMoney': value.playMoney,
    'label': value.label,
  };
}

