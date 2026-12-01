import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketIndexMethodologyResponseEnginesPublicationGate {
  trades: number;
  keys: number;
  counterparties: number;
}

export function GetVaultMarketIndexMethodologyResponseEnginesPublicationGateFromJSON(json: any): GetVaultMarketIndexMethodologyResponseEnginesPublicationGate {
  return GetVaultMarketIndexMethodologyResponseEnginesPublicationGateFromJSONTyped(json, false);
}

export function GetVaultMarketIndexMethodologyResponseEnginesPublicationGateFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexMethodologyResponseEnginesPublicationGate {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'trades': json['trades'],
    'keys': json['keys'],
    'counterparties': json['counterparties'],
  };
}

export function GetVaultMarketIndexMethodologyResponseEnginesPublicationGateToJSON(value?: GetVaultMarketIndexMethodologyResponseEnginesPublicationGate | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'trades': value.trades,
    'keys': value.keys,
    'counterparties': value.counterparties,
  };
}

