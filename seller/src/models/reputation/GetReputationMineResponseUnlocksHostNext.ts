import { exists, mapValues } from '../../runtime.ts';
export interface GetReputationMineResponseUnlocksHostNext {
  track: GetReputationMineResponseUnlocksHostNextTrackEnum;
  level: number;
  key: string;
  label: string;
}

export enum GetReputationMineResponseUnlocksHostNextTrackEnum {
  Host = 'host',
  Seller = 'seller',
  Trader = 'trader',
  Collector = 'collector'
}

export function GetReputationMineResponseUnlocksHostNextFromJSON(json: any): GetReputationMineResponseUnlocksHostNext {
  return GetReputationMineResponseUnlocksHostNextFromJSONTyped(json, false);
}

export function GetReputationMineResponseUnlocksHostNextFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetReputationMineResponseUnlocksHostNext {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'track': json['track'],
    'level': json['level'],
    'key': json['key'],
    'label': json['label'],
  };
}

export function GetReputationMineResponseUnlocksHostNextToJSON(value?: GetReputationMineResponseUnlocksHostNext | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'track': value.track,
    'level': value.level,
    'key': value.key,
    'label': value.label,
  };
}

