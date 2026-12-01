import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketDcmOptionsInputResponseGridCall,
  GetVaultMarketDcmOptionsInputResponseGridCallFromJSON,
  GetVaultMarketDcmOptionsInputResponseGridCallFromJSONTyped,
  GetVaultMarketDcmOptionsInputResponseGridCallToJSON,
} from './GetVaultMarketDcmOptionsInputResponseGridCall.ts';

export interface GetVaultMarketDcmOptionsInputResponseListed {
  symbol: string;
  optionType?: GetVaultMarketDcmOptionsInputResponseListedOptionTypeEnum;
  strike?: number | null;
  expiry?: string | null;
  underlying?: string | null;
  greeks?: GetVaultMarketDcmOptionsInputResponseGridCall | null;
}

export enum GetVaultMarketDcmOptionsInputResponseListedOptionTypeEnum {
  Put = 'put',
  Call = 'call'
}

export function GetVaultMarketDcmOptionsInputResponseListedFromJSON(json: any): GetVaultMarketDcmOptionsInputResponseListed {
  return GetVaultMarketDcmOptionsInputResponseListedFromJSONTyped(json, false);
}

export function GetVaultMarketDcmOptionsInputResponseListedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmOptionsInputResponseListed {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'symbol': json['symbol'],
    'optionType': !exists(json, 'optionType') ? undefined : json['optionType'],
    'strike': !exists(json, 'strike') ? undefined : json['strike'],
    'expiry': !exists(json, 'expiry') ? undefined : json['expiry'],
    'underlying': !exists(json, 'underlying') ? undefined : json['underlying'],
    'greeks': !exists(json, 'greeks') ? undefined : GetVaultMarketDcmOptionsInputResponseGridCallFromJSON(json['greeks']),
  };
}

export function GetVaultMarketDcmOptionsInputResponseListedToJSON(value?: GetVaultMarketDcmOptionsInputResponseListed | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'symbol': value.symbol,
    'optionType': value.optionType,
    'strike': value.strike,
    'expiry': value.expiry,
    'underlying': value.underlying,
    'greeks': GetVaultMarketDcmOptionsInputResponseGridCallToJSON(value.greeks),
  };
}

