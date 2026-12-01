import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketMarketModelResponseHalt,
  GetVaultMarketMarketModelResponseHaltFromJSON,
  GetVaultMarketMarketModelResponseHaltFromJSONTyped,
  GetVaultMarketMarketModelResponseHaltToJSON,
} from './GetVaultMarketMarketModelResponseHalt.ts';
import {
  GetVaultMarketProDepthResponse,
  GetVaultMarketProDepthResponseFromJSON,
  GetVaultMarketProDepthResponseFromJSONTyped,
  GetVaultMarketProDepthResponseToJSON,
} from './GetVaultMarketProDepthResponse.ts';
import {
  GetVaultMarketProStatResponse,
  GetVaultMarketProStatResponseFromJSON,
  GetVaultMarketProStatResponseFromJSONTyped,
  GetVaultMarketProStatResponseToJSON,
} from './GetVaultMarketProStatResponse.ts';
import {
  ListVaultMarketProTapeItem,
  ListVaultMarketProTapeItemFromJSON,
  ListVaultMarketProTapeItemFromJSONTyped,
  ListVaultMarketProTapeItemToJSON,
} from './ListVaultMarketProTapeItem.ts';

export interface GetVaultMarketProSnapshotResponse {
  bookKey: string;
  depth: GetVaultMarketProDepthResponse;
  trades: Array<ListVaultMarketProTapeItem>;
  stats: GetVaultMarketProStatResponse;
  markCents?: number | null;
  halt?: GetVaultMarketMarketModelResponseHalt | null;
}

export function GetVaultMarketProSnapshotResponseFromJSON(json: any): GetVaultMarketProSnapshotResponse {
  return GetVaultMarketProSnapshotResponseFromJSONTyped(json, false);
}

export function GetVaultMarketProSnapshotResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProSnapshotResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'depth': GetVaultMarketProDepthResponseFromJSON(json['depth']),
    'trades': ((json['trades'] as Array<any>).map(ListVaultMarketProTapeItemFromJSON)),
    'stats': GetVaultMarketProStatResponseFromJSON(json['stats']),
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'halt': !exists(json, 'halt') ? undefined : GetVaultMarketMarketModelResponseHaltFromJSON(json['halt']),
  };
}

export function GetVaultMarketProSnapshotResponseToJSON(value?: GetVaultMarketProSnapshotResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'depth': GetVaultMarketProDepthResponseToJSON(value.depth),
    'trades': ((value.trades as Array<any>).map(ListVaultMarketProTapeItemToJSON)),
    'stats': GetVaultMarketProStatResponseToJSON(value.stats),
    'markCents': value.markCents,
    'halt': GetVaultMarketMarketModelResponseHaltToJSON(value.halt),
  };
}

