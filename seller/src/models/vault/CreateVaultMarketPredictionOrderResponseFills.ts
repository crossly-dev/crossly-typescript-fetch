import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPredictionOrderResponseFills {
  id: string;
  contracts: number;
  yesPriceCents: number;
  role: string;
  feeCents: number;
  kind: string;
  at: string;
}

export function CreateVaultMarketPredictionOrderResponseFillsFromJSON(json: any): CreateVaultMarketPredictionOrderResponseFills {
  return CreateVaultMarketPredictionOrderResponseFillsFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionOrderResponseFillsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionOrderResponseFills {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'contracts': json['contracts'],
    'yesPriceCents': json['yesPriceCents'],
    'role': json['role'],
    'feeCents': json['feeCents'],
    'kind': json['kind'],
    'at': json['at'],
  };
}

export function CreateVaultMarketPredictionOrderResponseFillsToJSON(value?: CreateVaultMarketPredictionOrderResponseFills | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'contracts': value.contracts,
    'yesPriceCents': value.yesPriceCents,
    'role': value.role,
    'feeCents': value.feeCents,
    'kind': value.kind,
    'at': value.at,
  };
}

