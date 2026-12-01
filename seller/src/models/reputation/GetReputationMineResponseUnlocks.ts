import { exists, mapValues } from '../../runtime.ts';
import {
  GetReputationMineResponseUnlocksHost,
  GetReputationMineResponseUnlocksHostFromJSON,
  GetReputationMineResponseUnlocksHostFromJSONTyped,
  GetReputationMineResponseUnlocksHostToJSON,
} from './GetReputationMineResponseUnlocksHost.ts';

/**
 * Per track: what its level has unlocked, and the next unlock.
 */
export interface GetReputationMineResponseUnlocks {
  host: GetReputationMineResponseUnlocksHost;
  seller: GetReputationMineResponseUnlocksHost;
  trader: GetReputationMineResponseUnlocksHost;
  collector: GetReputationMineResponseUnlocksHost;
}

export function GetReputationMineResponseUnlocksFromJSON(json: any): GetReputationMineResponseUnlocks {
  return GetReputationMineResponseUnlocksFromJSONTyped(json, false);
}

export function GetReputationMineResponseUnlocksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetReputationMineResponseUnlocks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'host': GetReputationMineResponseUnlocksHostFromJSON(json['host']),
    'seller': GetReputationMineResponseUnlocksHostFromJSON(json['seller']),
    'trader': GetReputationMineResponseUnlocksHostFromJSON(json['trader']),
    'collector': GetReputationMineResponseUnlocksHostFromJSON(json['collector']),
  };
}

export function GetReputationMineResponseUnlocksToJSON(value?: GetReputationMineResponseUnlocks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'host': GetReputationMineResponseUnlocksHostToJSON(value.host),
    'seller': GetReputationMineResponseUnlocksHostToJSON(value.seller),
    'trader': GetReputationMineResponseUnlocksHostToJSON(value.trader),
    'collector': GetReputationMineResponseUnlocksHostToJSON(value.collector),
  };
}

