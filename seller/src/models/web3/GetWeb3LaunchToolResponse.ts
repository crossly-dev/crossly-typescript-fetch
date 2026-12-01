import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3LaunchToolResponseAllowlist,
  GetWeb3LaunchToolResponseAllowlistFromJSON,
  GetWeb3LaunchToolResponseAllowlistFromJSONTyped,
  GetWeb3LaunchToolResponseAllowlistToJSON,
} from './GetWeb3LaunchToolResponseAllowlist.ts';
import {
  GetWeb3LaunchToolResponseArt,
  GetWeb3LaunchToolResponseArtFromJSON,
  GetWeb3LaunchToolResponseArtFromJSONTyped,
  GetWeb3LaunchToolResponseArtToJSON,
} from './GetWeb3LaunchToolResponseArt.ts';
import {
  GetWeb3LaunchToolResponseRoyalties,
  GetWeb3LaunchToolResponseRoyaltiesFromJSON,
  GetWeb3LaunchToolResponseRoyaltiesFromJSONTyped,
  GetWeb3LaunchToolResponseRoyaltiesToJSON,
} from './GetWeb3LaunchToolResponseRoyalties.ts';
import {
  GetWeb3LaunchToolResponseSupply,
  GetWeb3LaunchToolResponseSupplyFromJSON,
  GetWeb3LaunchToolResponseSupplyFromJSONTyped,
  GetWeb3LaunchToolResponseSupplyToJSON,
} from './GetWeb3LaunchToolResponseSupply.ts';

export interface GetWeb3LaunchToolResponse {
  royalties: GetWeb3LaunchToolResponseRoyalties;
  allowlist: GetWeb3LaunchToolResponseAllowlist;
  art: GetWeb3LaunchToolResponseArt;
  supply: GetWeb3LaunchToolResponseSupply;
}

export function GetWeb3LaunchToolResponseFromJSON(json: any): GetWeb3LaunchToolResponse {
  return GetWeb3LaunchToolResponseFromJSONTyped(json, false);
}

export function GetWeb3LaunchToolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3LaunchToolResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'royalties': GetWeb3LaunchToolResponseRoyaltiesFromJSON(json['royalties']),
    'allowlist': GetWeb3LaunchToolResponseAllowlistFromJSON(json['allowlist']),
    'art': GetWeb3LaunchToolResponseArtFromJSON(json['art']),
    'supply': GetWeb3LaunchToolResponseSupplyFromJSON(json['supply']),
  };
}

export function GetWeb3LaunchToolResponseToJSON(value?: GetWeb3LaunchToolResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'royalties': GetWeb3LaunchToolResponseRoyaltiesToJSON(value.royalties),
    'allowlist': GetWeb3LaunchToolResponseAllowlistToJSON(value.allowlist),
    'art': GetWeb3LaunchToolResponseArtToJSON(value.art),
    'supply': GetWeb3LaunchToolResponseSupplyToJSON(value.supply),
  };
}

