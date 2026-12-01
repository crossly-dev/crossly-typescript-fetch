import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketWatchlistResponse {
  bookKey: string;
  watching: boolean;
}

export function CreateVaultMarketWatchlistResponseFromJSON(json: any): CreateVaultMarketWatchlistResponse {
  return CreateVaultMarketWatchlistResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketWatchlistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketWatchlistResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'watching': json['watching'],
  };
}

export function CreateVaultMarketWatchlistResponseToJSON(value?: CreateVaultMarketWatchlistResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'watching': value.watching,
  };
}

