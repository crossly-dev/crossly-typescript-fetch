import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionRulebookResponseOneOfCurrent {
  id: any | null;
  scope: string;
  seriesId: any | null;
  version: number;
  body: string;
  hash: string;
  prevHash: any | null;
  effectiveAt: any | null;
  createdAt: any | null;
}

export function GetVaultMarketPredictionRulebookResponseOneOfCurrentFromJSON(json: any): GetVaultMarketPredictionRulebookResponseOneOfCurrent {
  return GetVaultMarketPredictionRulebookResponseOneOfCurrentFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionRulebookResponseOneOfCurrentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionRulebookResponseOneOfCurrent {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'scope': json['scope'],
    'seriesId': json['seriesId'],
    'version': json['version'],
    'body': json['body'],
    'hash': json['hash'],
    'prevHash': json['prevHash'],
    'effectiveAt': json['effectiveAt'],
    'createdAt': json['createdAt'],
  };
}

export function GetVaultMarketPredictionRulebookResponseOneOfCurrentToJSON(value?: GetVaultMarketPredictionRulebookResponseOneOfCurrent | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'scope': value.scope,
    'seriesId': value.seriesId,
    'version': value.version,
    'body': value.body,
    'hash': value.hash,
    'prevHash': value.prevHash,
    'effectiveAt': value.effectiveAt,
    'createdAt': value.createdAt,
  };
}

