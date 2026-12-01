import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerVaultMarketPredictionCommentsItemRepliesAuthor {
  name?: string | null;
  forecasterId?: string | null;
  holds?: string | null;
}

export function ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorFromJSON(json: any): ListBuyerVaultMarketPredictionCommentsItemRepliesAuthor {
  return ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketPredictionCommentsItemRepliesAuthor {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'forecasterId': !exists(json, 'forecasterId') ? undefined : json['forecasterId'],
    'holds': !exists(json, 'holds') ? undefined : json['holds'],
  };
}

export function ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorToJSON(value?: ListBuyerVaultMarketPredictionCommentsItemRepliesAuthor | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'forecasterId': value.forecasterId,
    'holds': value.holds,
  };
}

