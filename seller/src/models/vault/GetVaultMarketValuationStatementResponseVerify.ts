import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketValuationStatementResponseVerify {
  url: string;
  qrDataUrl?: string | null;
}

export function GetVaultMarketValuationStatementResponseVerifyFromJSON(json: any): GetVaultMarketValuationStatementResponseVerify {
  return GetVaultMarketValuationStatementResponseVerifyFromJSONTyped(json, false);
}

export function GetVaultMarketValuationStatementResponseVerifyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValuationStatementResponseVerify {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'url': json['url'],
    'qrDataUrl': !exists(json, 'qrDataUrl') ? undefined : json['qrDataUrl'],
  };
}

export function GetVaultMarketValuationStatementResponseVerifyToJSON(value?: GetVaultMarketValuationStatementResponseVerify | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'url': value.url,
    'qrDataUrl': value.qrDataUrl,
  };
}

