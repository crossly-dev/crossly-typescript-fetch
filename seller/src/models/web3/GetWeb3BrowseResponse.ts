import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3BrowseResponseCategories,
  GetWeb3BrowseResponseCategoriesFromJSON,
  GetWeb3BrowseResponseCategoriesFromJSONTyped,
  GetWeb3BrowseResponseCategoriesToJSON,
} from './GetWeb3BrowseResponseCategories.ts';
import {
  GetWeb3BrowseResponseChains,
  GetWeb3BrowseResponseChainsFromJSON,
  GetWeb3BrowseResponseChainsFromJSONTyped,
  GetWeb3BrowseResponseChainsToJSON,
} from './GetWeb3BrowseResponseChains.ts';
import {
  GetWeb3BrowseResponseTop,
  GetWeb3BrowseResponseTopFromJSON,
  GetWeb3BrowseResponseTopFromJSONTyped,
  GetWeb3BrowseResponseTopToJSON,
} from './GetWeb3BrowseResponseTop.ts';

export interface GetWeb3BrowseResponse {
  categories: Array<GetWeb3BrowseResponseCategories>;
  chains: Array<GetWeb3BrowseResponseChains>;
  total: number;
  top: GetWeb3BrowseResponseTop;
  letters: GetWeb3BrowseResponseTop;
}

export function GetWeb3BrowseResponseFromJSON(json: any): GetWeb3BrowseResponse {
  return GetWeb3BrowseResponseFromJSONTyped(json, false);
}

export function GetWeb3BrowseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3BrowseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'categories': ((json['categories'] as Array<any>).map(GetWeb3BrowseResponseCategoriesFromJSON)),
    'chains': ((json['chains'] as Array<any>).map(GetWeb3BrowseResponseChainsFromJSON)),
    'total': json['total'],
    'top': GetWeb3BrowseResponseTopFromJSON(json['top']),
    'letters': GetWeb3BrowseResponseTopFromJSON(json['letters']),
  };
}

export function GetWeb3BrowseResponseToJSON(value?: GetWeb3BrowseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'categories': ((value.categories as Array<any>).map(GetWeb3BrowseResponseCategoriesToJSON)),
    'chains': ((value.chains as Array<any>).map(GetWeb3BrowseResponseChainsToJSON)),
    'total': value.total,
    'top': GetWeb3BrowseResponseTopToJSON(value.top),
    'letters': GetWeb3BrowseResponseTopToJSON(value.letters),
  };
}

