import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldLauncherResponseDataPortals,
  GetWorldLauncherResponseDataPortalsFromJSON,
  GetWorldLauncherResponseDataPortalsFromJSONTyped,
  GetWorldLauncherResponseDataPortalsToJSON,
} from './GetWorldLauncherResponseDataPortals.ts';

export interface GetWorldLauncherResponseData {
  /**
   * The published weights the scores came from.
   */
  weights: string;
  generatedAt: string;
  /**
   * First-party share of the portal ring (capped at FIRST_PARTY_PRIME_SHARE).
   */
  firstPartyShare: number;
  portals: Array<GetWorldLauncherResponseDataPortals>;
}

export function GetWorldLauncherResponseDataFromJSON(json: any): GetWorldLauncherResponseData {
  return GetWorldLauncherResponseDataFromJSONTyped(json, false);
}

export function GetWorldLauncherResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldLauncherResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'weights': json['weights'],
    'generatedAt': json['generatedAt'],
    'firstPartyShare': json['firstPartyShare'],
    'portals': ((json['portals'] as Array<any>).map(GetWorldLauncherResponseDataPortalsFromJSON)),
  };
}

export function GetWorldLauncherResponseDataToJSON(value?: GetWorldLauncherResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'weights': value.weights,
    'generatedAt': value.generatedAt,
    'firstPartyShare': value.firstPartyShare,
    'portals': ((value.portals as Array<any>).map(GetWorldLauncherResponseDataPortalsToJSON)),
  };
}

