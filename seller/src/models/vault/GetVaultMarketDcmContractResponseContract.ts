import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketDcmContractResponseContract {
  symbol: string;
  name?: string | null;
  kind: GetVaultMarketDcmContractResponseContractKindEnum;
  indexSlug?: string | null;
  multiplier?: number | null;
  tick?: number | null;
  expiry?: string | null;
  strike?: number | null;
  optionType?: GetVaultMarketDcmContractResponseContractOptionTypeEnum;
  underlying?: string | null;
  status: string;
  fetchedAt: string;
}

export enum GetVaultMarketDcmContractResponseContractKindEnum {
  Option = 'option',
  Perp = 'perp',
  Future = 'future'
}/**
*/
export enum GetVaultMarketDcmContractResponseContractOptionTypeEnum {
  Put = 'put',
  Call = 'call'
}

export function GetVaultMarketDcmContractResponseContractFromJSON(json: any): GetVaultMarketDcmContractResponseContract {
  return GetVaultMarketDcmContractResponseContractFromJSONTyped(json, false);
}

export function GetVaultMarketDcmContractResponseContractFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmContractResponseContract {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'symbol': json['symbol'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'kind': json['kind'],
    'indexSlug': !exists(json, 'indexSlug') ? undefined : json['indexSlug'],
    'multiplier': !exists(json, 'multiplier') ? undefined : json['multiplier'],
    'tick': !exists(json, 'tick') ? undefined : json['tick'],
    'expiry': !exists(json, 'expiry') ? undefined : json['expiry'],
    'strike': !exists(json, 'strike') ? undefined : json['strike'],
    'optionType': !exists(json, 'optionType') ? undefined : json['optionType'],
    'underlying': !exists(json, 'underlying') ? undefined : json['underlying'],
    'status': json['status'],
    'fetchedAt': json['fetchedAt'],
  };
}

export function GetVaultMarketDcmContractResponseContractToJSON(value?: GetVaultMarketDcmContractResponseContract | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'symbol': value.symbol,
    'name': value.name,
    'kind': value.kind,
    'indexSlug': value.indexSlug,
    'multiplier': value.multiplier,
    'tick': value.tick,
    'expiry': value.expiry,
    'strike': value.strike,
    'optionType': value.optionType,
    'underlying': value.underlying,
    'status': value.status,
    'fetchedAt': value.fetchedAt,
  };
}

