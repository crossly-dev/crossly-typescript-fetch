import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionRulebookResponseOneOf1Current {
  id: string;
  scope: GetVaultMarketPredictionRulebookResponseOneOf1CurrentScopeEnum;
  seriesId?: string | null;
  version: number;
  body: string;
  hash: string;
  prevHash?: string | null;
  effectiveAt: string;
  createdAt: string;
}

export enum GetVaultMarketPredictionRulebookResponseOneOf1CurrentScopeEnum {
  Venue = 'venue',
  Series = 'series'
}

export function GetVaultMarketPredictionRulebookResponseOneOf1CurrentFromJSON(json: any): GetVaultMarketPredictionRulebookResponseOneOf1Current {
  return GetVaultMarketPredictionRulebookResponseOneOf1CurrentFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionRulebookResponseOneOf1CurrentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionRulebookResponseOneOf1Current {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'scope': json['scope'],
    'seriesId': !exists(json, 'seriesId') ? undefined : json['seriesId'],
    'version': json['version'],
    'body': json['body'],
    'hash': json['hash'],
    'prevHash': !exists(json, 'prevHash') ? undefined : json['prevHash'],
    'effectiveAt': json['effectiveAt'],
    'createdAt': json['createdAt'],
  };
}

export function GetVaultMarketPredictionRulebookResponseOneOf1CurrentToJSON(value?: GetVaultMarketPredictionRulebookResponseOneOf1Current | null): any {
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

