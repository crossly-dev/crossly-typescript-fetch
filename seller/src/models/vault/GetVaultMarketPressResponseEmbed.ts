import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPressResponseEmbed {
  script: string;
  index: string;
  mark: string;
}

export function GetVaultMarketPressResponseEmbedFromJSON(json: any): GetVaultMarketPressResponseEmbed {
  return GetVaultMarketPressResponseEmbedFromJSONTyped(json, false);
}

export function GetVaultMarketPressResponseEmbedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPressResponseEmbed {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'script': json['script'],
    'index': json['index'],
    'mark': json['mark'],
  };
}

export function GetVaultMarketPressResponseEmbedToJSON(value?: GetVaultMarketPressResponseEmbed | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'script': value.script,
    'index': value.index,
    'mark': value.mark,
  };
}

