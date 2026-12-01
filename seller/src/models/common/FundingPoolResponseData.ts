import { exists, mapValues } from '../../runtime.ts';
import {
  FundingPoolResponseDataHistory,
  FundingPoolResponseDataHistoryFromJSON,
  FundingPoolResponseDataHistoryFromJSONTyped,
  FundingPoolResponseDataHistoryToJSON,
} from './FundingPoolResponseDataHistory.ts';
import {
  FundingPoolResponseDataPool,
  FundingPoolResponseDataPoolFromJSON,
  FundingPoolResponseDataPoolFromJSONTyped,
  FundingPoolResponseDataPoolToJSON,
} from './FundingPoolResponseDataPool.ts';
import {
  FundingPoolResponseDataPosition,
  FundingPoolResponseDataPositionFromJSON,
  FundingPoolResponseDataPositionFromJSONTyped,
  FundingPoolResponseDataPositionToJSON,
} from './FundingPoolResponseDataPosition.ts';
import {
  FundingPoolResponseDataUnstakeRequests,
  FundingPoolResponseDataUnstakeRequestsFromJSON,
  FundingPoolResponseDataUnstakeRequestsFromJSONTyped,
  FundingPoolResponseDataUnstakeRequestsToJSON,
} from './FundingPoolResponseDataUnstakeRequests.ts';
import {
  FundingPoolResponseDataWaitlist,
  FundingPoolResponseDataWaitlistFromJSON,
  FundingPoolResponseDataWaitlistFromJSONTyped,
  FundingPoolResponseDataWaitlistToJSON,
} from './FundingPoolResponseDataWaitlist.ts';

export interface FundingPoolResponseData {
  pool: FundingPoolResponseDataPool;
  message: string;
  disclosure: Array<string>;
  apyBps?: number | null;
  apyWindowDays: number;
  lockupOptions: Array<number>;
  position?: FundingPoolResponseDataPosition | null;
  unstakeRequests: Array<FundingPoolResponseDataUnstakeRequests>;
  history: Array<FundingPoolResponseDataHistory>;
  waitlist?: FundingPoolResponseDataWaitlist | null;
}

export function FundingPoolResponseDataFromJSON(json: any): FundingPoolResponseData {
  return FundingPoolResponseDataFromJSONTyped(json, false);
}

export function FundingPoolResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): FundingPoolResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pool': FundingPoolResponseDataPoolFromJSON(json['pool']),
    'message': json['message'],
    'disclosure': json['disclosure'],
    'apyBps': !exists(json, 'apyBps') ? undefined : json['apyBps'],
    'apyWindowDays': json['apyWindowDays'],
    'lockupOptions': json['lockupOptions'],
    'position': !exists(json, 'position') ? undefined : FundingPoolResponseDataPositionFromJSON(json['position']),
    'unstakeRequests': ((json['unstakeRequests'] as Array<any>).map(FundingPoolResponseDataUnstakeRequestsFromJSON)),
    'history': ((json['history'] as Array<any>).map(FundingPoolResponseDataHistoryFromJSON)),
    'waitlist': !exists(json, 'waitlist') ? undefined : FundingPoolResponseDataWaitlistFromJSON(json['waitlist']),
  };
}

export function FundingPoolResponseDataToJSON(value?: FundingPoolResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pool': FundingPoolResponseDataPoolToJSON(value.pool),
    'message': value.message,
    'disclosure': value.disclosure,
    'apyBps': value.apyBps,
    'apyWindowDays': value.apyWindowDays,
    'lockupOptions': value.lockupOptions,
    'position': FundingPoolResponseDataPositionToJSON(value.position),
    'unstakeRequests': ((value.unstakeRequests as Array<any>).map(FundingPoolResponseDataUnstakeRequestsToJSON)),
    'history': ((value.history as Array<any>).map(FundingPoolResponseDataHistoryToJSON)),
    'waitlist': FundingPoolResponseDataWaitlistToJSON(value.waitlist),
  };
}

