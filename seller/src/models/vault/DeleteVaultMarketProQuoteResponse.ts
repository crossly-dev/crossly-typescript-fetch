import { exists, mapValues } from '../../runtime.ts';
export interface DeleteVaultMarketProQuoteResponse {
  pulled: number;
}

export function DeleteVaultMarketProQuoteResponseFromJSON(json: any): DeleteVaultMarketProQuoteResponse {
  return DeleteVaultMarketProQuoteResponseFromJSONTyped(json, false);
}

export function DeleteVaultMarketProQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteVaultMarketProQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pulled': json['pulled'],
  };
}

export function DeleteVaultMarketProQuoteResponseToJSON(value?: DeleteVaultMarketProQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pulled': value.pulled,
  };
}

