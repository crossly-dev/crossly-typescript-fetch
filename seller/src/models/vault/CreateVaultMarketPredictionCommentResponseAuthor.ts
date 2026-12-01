import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPredictionCommentResponseAuthor {
  name?: string | null;
  forecasterId?: string | null;
  holds?: string | null;
}

export function CreateVaultMarketPredictionCommentResponseAuthorFromJSON(json: any): CreateVaultMarketPredictionCommentResponseAuthor {
  return CreateVaultMarketPredictionCommentResponseAuthorFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionCommentResponseAuthorFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionCommentResponseAuthor {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'forecasterId': !exists(json, 'forecasterId') ? undefined : json['forecasterId'],
    'holds': !exists(json, 'holds') ? undefined : json['holds'],
  };
}

export function CreateVaultMarketPredictionCommentResponseAuthorToJSON(value?: CreateVaultMarketPredictionCommentResponseAuthor | null): any {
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

