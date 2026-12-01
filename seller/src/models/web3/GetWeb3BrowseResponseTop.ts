import { exists, mapValues } from '../../runtime.ts';
/**
 * The browse bar's hover panels: the top collections of each category and chain.
 */
export interface GetWeb3BrowseResponseTop {
  categories: { [key: string]: any; };
  chains: { [key: string]: any; };
}

export function GetWeb3BrowseResponseTopFromJSON(json: any): GetWeb3BrowseResponseTop {
  return GetWeb3BrowseResponseTopFromJSONTyped(json, false);
}

export function GetWeb3BrowseResponseTopFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3BrowseResponseTop {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'categories': json['categories'],
    'chains': json['chains'],
  };
}

export function GetWeb3BrowseResponseTopToJSON(value?: GetWeb3BrowseResponseTop | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'categories': value.categories,
    'chains': value.chains,
  };
}

