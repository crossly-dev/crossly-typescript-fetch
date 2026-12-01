import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketIndexMethodologyResponseEnginesPublicationGate,
  GetVaultMarketIndexMethodologyResponseEnginesPublicationGateFromJSON,
  GetVaultMarketIndexMethodologyResponseEnginesPublicationGateFromJSONTyped,
  GetVaultMarketIndexMethodologyResponseEnginesPublicationGateToJSON,
} from './GetVaultMarketIndexMethodologyResponseEnginesPublicationGate.ts';

export interface GetVaultMarketIndexMethodologyResponseEngines {
  dailyChain: string;
  tpd: string;
  repeatSales: string;
  publicationGate: GetVaultMarketIndexMethodologyResponseEnginesPublicationGate;
  belowGate: string;
}

export function GetVaultMarketIndexMethodologyResponseEnginesFromJSON(json: any): GetVaultMarketIndexMethodologyResponseEngines {
  return GetVaultMarketIndexMethodologyResponseEnginesFromJSONTyped(json, false);
}

export function GetVaultMarketIndexMethodologyResponseEnginesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexMethodologyResponseEngines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dailyChain': json['dailyChain'],
    'tpd': json['tpd'],
    'repeatSales': json['repeatSales'],
    'publicationGate': GetVaultMarketIndexMethodologyResponseEnginesPublicationGateFromJSON(json['publicationGate']),
    'belowGate': json['belowGate'],
  };
}

export function GetVaultMarketIndexMethodologyResponseEnginesToJSON(value?: GetVaultMarketIndexMethodologyResponseEngines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'dailyChain': value.dailyChain,
    'tpd': value.tpd,
    'repeatSales': value.repeatSales,
    'publicationGate': GetVaultMarketIndexMethodologyResponseEnginesPublicationGateToJSON(value.publicationGate),
    'belowGate': value.belowGate,
  };
}

