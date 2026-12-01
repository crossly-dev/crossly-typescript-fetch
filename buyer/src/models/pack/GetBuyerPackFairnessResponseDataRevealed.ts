import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerPackFairnessResponseDataRevealed {
  id: string;
  serverSeed: string;
  serverSeedHash: string;
  clientSeed: string;
  nonce: number;
  revealedAt: string;
}

export function GetBuyerPackFairnessResponseDataRevealedFromJSON(json: any): GetBuyerPackFairnessResponseDataRevealed {
  return GetBuyerPackFairnessResponseDataRevealedFromJSONTyped(json, false);
}

export function GetBuyerPackFairnessResponseDataRevealedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPackFairnessResponseDataRevealed {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'serverSeed': json['serverSeed'],
    'serverSeedHash': json['serverSeedHash'],
    'clientSeed': json['clientSeed'],
    'nonce': json['nonce'],
    'revealedAt': json['revealedAt'],
  };
}

export function GetBuyerPackFairnessResponseDataRevealedToJSON(value?: GetBuyerPackFairnessResponseDataRevealed | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'serverSeed': value.serverSeed,
    'serverSeedHash': value.serverSeedHash,
    'clientSeed': value.clientSeed,
    'nonce': value.nonce,
    'revealedAt': value.revealedAt,
  };
}

