import { exists, mapValues } from '../../runtime.ts';
export interface GetReputationMineResponseTracksHost {
  track: GetReputationMineResponseTracksHostTrackEnum;
  label: string;
  points: number;
  level: number;
  /**
   * Points for the next level, or null at the top.
   */
  nextAt?: number | null;
  /**
   * How the points were earned, biggest first; penalties included.
   */
  lines: Array<{ [key: string]: any; }>;
}

export enum GetReputationMineResponseTracksHostTrackEnum {
  Host = 'host',
  Seller = 'seller',
  Trader = 'trader',
  Collector = 'collector'
}

export function GetReputationMineResponseTracksHostFromJSON(json: any): GetReputationMineResponseTracksHost {
  return GetReputationMineResponseTracksHostFromJSONTyped(json, false);
}

export function GetReputationMineResponseTracksHostFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetReputationMineResponseTracksHost {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'track': json['track'],
    'label': json['label'],
    'points': json['points'],
    'level': json['level'],
    'nextAt': !exists(json, 'nextAt') ? undefined : json['nextAt'],
    'lines': json['lines'],
  };
}

export function GetReputationMineResponseTracksHostToJSON(value?: GetReputationMineResponseTracksHost | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'track': value.track,
    'label': value.label,
    'points': value.points,
    'level': value.level,
    'nextAt': value.nextAt,
    'lines': value.lines,
  };
}

