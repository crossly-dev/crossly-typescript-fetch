import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketDcmOptionsInputResponseForward {
  value?: number | null;
  source: GetVaultMarketDcmOptionsInputResponseForwardSourceEnum;
  symbol?: string | null;
}

export enum GetVaultMarketDcmOptionsInputResponseForwardSourceEnum {
  None = 'none',
  PartnerMark = 'partner_mark',
  CrosslyClose = 'crossly_close'
}

export function GetVaultMarketDcmOptionsInputResponseForwardFromJSON(json: any): GetVaultMarketDcmOptionsInputResponseForward {
  return GetVaultMarketDcmOptionsInputResponseForwardFromJSONTyped(json, false);
}

export function GetVaultMarketDcmOptionsInputResponseForwardFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmOptionsInputResponseForward {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': !exists(json, 'value') ? undefined : json['value'],
    'source': json['source'],
    'symbol': !exists(json, 'symbol') ? undefined : json['symbol'],
  };
}

export function GetVaultMarketDcmOptionsInputResponseForwardToJSON(value?: GetVaultMarketDcmOptionsInputResponseForward | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': value.value,
    'source': value.source,
    'symbol': value.symbol,
  };
}

