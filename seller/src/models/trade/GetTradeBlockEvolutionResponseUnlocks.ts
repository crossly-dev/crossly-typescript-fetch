import { exists, mapValues } from '../../runtime.ts';
export interface GetTradeBlockEvolutionResponseUnlocks {
  id: string;
  tradeId: string;
  source: string;
  status: string;
  claimedAt?: Date | null;
  createdAt: Date;
  name: string;
  note?: string | null;
  cosmeticId: string;
  cosmeticName: string;
  cosmeticSku: string;
}

export function GetTradeBlockEvolutionResponseUnlocksFromJSON(json: any): GetTradeBlockEvolutionResponseUnlocks {
  return GetTradeBlockEvolutionResponseUnlocksFromJSONTyped(json, false);
}

export function GetTradeBlockEvolutionResponseUnlocksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTradeBlockEvolutionResponseUnlocks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'tradeId': json['tradeId'],
    'source': json['source'],
    'status': json['status'],
    'claimedAt': !exists(json, 'claimedAt') ? undefined : (json['claimedAt'] === null ? null : new Date(json['claimedAt'])),
    'createdAt': (new Date(json['createdAt'])),
    'name': json['name'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'cosmeticId': json['cosmeticId'],
    'cosmeticName': json['cosmeticName'],
    'cosmeticSku': json['cosmeticSku'],
  };
}

export function GetTradeBlockEvolutionResponseUnlocksToJSON(value?: GetTradeBlockEvolutionResponseUnlocks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'tradeId': value.tradeId,
    'source': value.source,
    'status': value.status,
    'claimedAt': value.claimedAt === undefined ? undefined : (value.claimedAt === null ? null : value.claimedAt.toISOString()),
    'createdAt': (value.createdAt.toISOString()),
    'name': value.name,
    'note': value.note,
    'cosmeticId': value.cosmeticId,
    'cosmeticName': value.cosmeticName,
    'cosmeticSku': value.cosmeticSku,
  };
}

