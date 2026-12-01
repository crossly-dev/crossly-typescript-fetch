import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketCollectionWorthWatchResponse {
  watched: number;
  skipped: number;
}

export function CreateVaultMarketCollectionWorthWatchResponseFromJSON(json: any): CreateVaultMarketCollectionWorthWatchResponse {
  return CreateVaultMarketCollectionWorthWatchResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketCollectionWorthWatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketCollectionWorthWatchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'watched': json['watched'],
    'skipped': json['skipped'],
  };
}

export function CreateVaultMarketCollectionWorthWatchResponseToJSON(value?: CreateVaultMarketCollectionWorthWatchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'watched': value.watched,
    'skipped': value.skipped,
  };
}

