import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketPriceWidgetsItemSnippets {
  iframe: string;
  script: string;
}

export function ListVaultMarketPriceWidgetsItemSnippetsFromJSON(json: any): ListVaultMarketPriceWidgetsItemSnippets {
  return ListVaultMarketPriceWidgetsItemSnippetsFromJSONTyped(json, false);
}

export function ListVaultMarketPriceWidgetsItemSnippetsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPriceWidgetsItemSnippets {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'iframe': json['iframe'],
    'script': json['script'],
  };
}

export function ListVaultMarketPriceWidgetsItemSnippetsToJSON(value?: ListVaultMarketPriceWidgetsItemSnippets | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'iframe': value.iframe,
    'script': value.script,
  };
}

