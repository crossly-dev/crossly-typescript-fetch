import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketDcmOptionsInputResponseForward,
  GetVaultMarketDcmOptionsInputResponseForwardFromJSON,
  GetVaultMarketDcmOptionsInputResponseForwardFromJSONTyped,
  GetVaultMarketDcmOptionsInputResponseForwardToJSON,
} from './GetVaultMarketDcmOptionsInputResponseForward.ts';
import {
  GetVaultMarketDcmOptionsInputResponseGrid,
  GetVaultMarketDcmOptionsInputResponseGridFromJSON,
  GetVaultMarketDcmOptionsInputResponseGridFromJSONTyped,
  GetVaultMarketDcmOptionsInputResponseGridToJSON,
} from './GetVaultMarketDcmOptionsInputResponseGrid.ts';
import {
  GetVaultMarketDcmOptionsInputResponseListed,
  GetVaultMarketDcmOptionsInputResponseListedFromJSON,
  GetVaultMarketDcmOptionsInputResponseListedFromJSONTyped,
  GetVaultMarketDcmOptionsInputResponseListedToJSON,
} from './GetVaultMarketDcmOptionsInputResponseListed.ts';
import {
  GetVaultMarketDcmOptionsInputResponseVol,
  GetVaultMarketDcmOptionsInputResponseVolFromJSON,
  GetVaultMarketDcmOptionsInputResponseVolFromJSONTyped,
  GetVaultMarketDcmOptionsInputResponseVolToJSON,
} from './GetVaultMarketDcmOptionsInputResponseVol.ts';

export interface GetVaultMarketDcmOptionsInputResponse {
  label: string;
  derived: boolean;
  index: string;
  dcm?: string | null;
  vol: GetVaultMarketDcmOptionsInputResponseVol;
  forward: GetVaultMarketDcmOptionsInputResponseForward;
  rateBps: number;
  grid: Array<GetVaultMarketDcmOptionsInputResponseGrid>;
  listed: Array<GetVaultMarketDcmOptionsInputResponseListed>;
  asOf: string;
}

export function GetVaultMarketDcmOptionsInputResponseFromJSON(json: any): GetVaultMarketDcmOptionsInputResponse {
  return GetVaultMarketDcmOptionsInputResponseFromJSONTyped(json, false);
}

export function GetVaultMarketDcmOptionsInputResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmOptionsInputResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'derived': json['derived'],
    'index': json['index'],
    'dcm': !exists(json, 'dcm') ? undefined : json['dcm'],
    'vol': GetVaultMarketDcmOptionsInputResponseVolFromJSON(json['vol']),
    'forward': GetVaultMarketDcmOptionsInputResponseForwardFromJSON(json['forward']),
    'rateBps': json['rateBps'],
    'grid': ((json['grid'] as Array<any>).map(GetVaultMarketDcmOptionsInputResponseGridFromJSON)),
    'listed': ((json['listed'] as Array<any>).map(GetVaultMarketDcmOptionsInputResponseListedFromJSON)),
    'asOf': json['asOf'],
  };
}

export function GetVaultMarketDcmOptionsInputResponseToJSON(value?: GetVaultMarketDcmOptionsInputResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'derived': value.derived,
    'index': value.index,
    'dcm': value.dcm,
    'vol': GetVaultMarketDcmOptionsInputResponseVolToJSON(value.vol),
    'forward': GetVaultMarketDcmOptionsInputResponseForwardToJSON(value.forward),
    'rateBps': value.rateBps,
    'grid': ((value.grid as Array<any>).map(GetVaultMarketDcmOptionsInputResponseGridToJSON)),
    'listed': ((value.listed as Array<any>).map(GetVaultMarketDcmOptionsInputResponseListedToJSON)),
    'asOf': value.asOf,
  };
}

