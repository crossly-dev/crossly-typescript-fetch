import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionMarketResponseRules {
  seriesCode: string;
  text: string;
  hash: string;
  version: number;
}

export function GetVaultMarketPredictionMarketResponseRulesFromJSON(json: any): GetVaultMarketPredictionMarketResponseRules {
  return GetVaultMarketPredictionMarketResponseRulesFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionMarketResponseRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMarketResponseRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seriesCode': json['seriesCode'],
    'text': json['text'],
    'hash': json['hash'],
    'version': json['version'],
  };
}

export function GetVaultMarketPredictionMarketResponseRulesToJSON(value?: GetVaultMarketPredictionMarketResponseRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seriesCode': value.seriesCode,
    'text': value.text,
    'hash': value.hash,
    'version': value.version,
  };
}

