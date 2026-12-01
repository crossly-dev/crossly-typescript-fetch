import { exists, mapValues } from '../../runtime.ts';
import {
  GetReputationMineResponseTracksHost,
  GetReputationMineResponseTracksHostFromJSON,
  GetReputationMineResponseTracksHostFromJSONTyped,
  GetReputationMineResponseTracksHostToJSON,
} from './GetReputationMineResponseTracksHost.ts';

export interface GetReputationMineResponseTracks {
  host: GetReputationMineResponseTracksHost;
  seller: GetReputationMineResponseTracksHost;
  trader: GetReputationMineResponseTracksHost;
  collector: GetReputationMineResponseTracksHost;
}

export function GetReputationMineResponseTracksFromJSON(json: any): GetReputationMineResponseTracks {
  return GetReputationMineResponseTracksFromJSONTyped(json, false);
}

export function GetReputationMineResponseTracksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetReputationMineResponseTracks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'host': GetReputationMineResponseTracksHostFromJSON(json['host']),
    'seller': GetReputationMineResponseTracksHostFromJSON(json['seller']),
    'trader': GetReputationMineResponseTracksHostFromJSON(json['trader']),
    'collector': GetReputationMineResponseTracksHostFromJSON(json['collector']),
  };
}

export function GetReputationMineResponseTracksToJSON(value?: GetReputationMineResponseTracks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'host': GetReputationMineResponseTracksHostToJSON(value.host),
    'seller': GetReputationMineResponseTracksHostToJSON(value.seller),
    'trader': GetReputationMineResponseTracksHostToJSON(value.trader),
    'collector': GetReputationMineResponseTracksHostToJSON(value.collector),
  };
}

