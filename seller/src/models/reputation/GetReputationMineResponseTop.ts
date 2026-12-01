import { exists, mapValues } from '../../runtime.ts';
/**
 * The highest level, for the nameplate; null below level 1 everywhere.
 */
export interface GetReputationMineResponseTop {
  track: GetReputationMineResponseTopTrackEnum;
  level: number;
}

export enum GetReputationMineResponseTopTrackEnum {
  Host = 'host',
  Seller = 'seller',
  Trader = 'trader',
  Collector = 'collector'
}

export function GetReputationMineResponseTopFromJSON(json: any): GetReputationMineResponseTop {
  return GetReputationMineResponseTopFromJSONTyped(json, false);
}

export function GetReputationMineResponseTopFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetReputationMineResponseTop {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'track': json['track'],
    'level': json['level'],
  };
}

export function GetReputationMineResponseTopToJSON(value?: GetReputationMineResponseTop | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'track': value.track,
    'level': value.level,
  };
}

