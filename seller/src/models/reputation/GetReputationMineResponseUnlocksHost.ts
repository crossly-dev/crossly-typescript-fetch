import { exists, mapValues } from '../../runtime.ts';
import {
  GetReputationMineResponseUnlocksHostNext,
  GetReputationMineResponseUnlocksHostNextFromJSON,
  GetReputationMineResponseUnlocksHostNextFromJSONTyped,
  GetReputationMineResponseUnlocksHostNextToJSON,
} from './GetReputationMineResponseUnlocksHostNext.ts';

export interface GetReputationMineResponseUnlocksHost {
  have: Array<{ [key: string]: any; }>;
  next?: GetReputationMineResponseUnlocksHostNext | null;
}

export function GetReputationMineResponseUnlocksHostFromJSON(json: any): GetReputationMineResponseUnlocksHost {
  return GetReputationMineResponseUnlocksHostFromJSONTyped(json, false);
}

export function GetReputationMineResponseUnlocksHostFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetReputationMineResponseUnlocksHost {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'have': json['have'],
    'next': !exists(json, 'next') ? undefined : GetReputationMineResponseUnlocksHostNextFromJSON(json['next']),
  };
}

export function GetReputationMineResponseUnlocksHostToJSON(value?: GetReputationMineResponseUnlocksHost | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'have': value.have,
    'next': GetReputationMineResponseUnlocksHostNextToJSON(value.next),
  };
}

