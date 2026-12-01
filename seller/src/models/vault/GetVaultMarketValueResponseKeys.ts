import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketValueResponseKeysInstantExit,
  GetVaultMarketValueResponseKeysInstantExitFromJSON,
  GetVaultMarketValueResponseKeysInstantExitFromJSONTyped,
  GetVaultMarketValueResponseKeysInstantExitToJSON,
} from './GetVaultMarketValueResponseKeysInstantExit.ts';
import {
  GetVaultMarketValueResponseKeysMark,
  GetVaultMarketValueResponseKeysMarkFromJSON,
  GetVaultMarketValueResponseKeysMarkFromJSONTyped,
  GetVaultMarketValueResponseKeysMarkToJSON,
} from './GetVaultMarketValueResponseKeysMark.ts';

export interface GetVaultMarketValueResponseKeys {
  bookKey: string;
  variantId: string;
  variantLabel?: string | null;
  condition: string;
  gradeKey?: string | null;
  mark: GetVaultMarketValueResponseKeysMark;
  trades: number;
  vaultUnits: number;
  instantExit: GetVaultMarketValueResponseKeysInstantExit;
  depositable: boolean;
}

export function GetVaultMarketValueResponseKeysFromJSON(json: any): GetVaultMarketValueResponseKeys {
  return GetVaultMarketValueResponseKeysFromJSONTyped(json, false);
}

export function GetVaultMarketValueResponseKeysFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValueResponseKeys {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'variantId': json['variantId'],
    'variantLabel': !exists(json, 'variantLabel') ? undefined : json['variantLabel'],
    'condition': json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
    'mark': GetVaultMarketValueResponseKeysMarkFromJSON(json['mark']),
    'trades': json['trades'],
    'vaultUnits': json['vaultUnits'],
    'instantExit': GetVaultMarketValueResponseKeysInstantExitFromJSON(json['instantExit']),
    'depositable': json['depositable'],
  };
}

export function GetVaultMarketValueResponseKeysToJSON(value?: GetVaultMarketValueResponseKeys | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'variantId': value.variantId,
    'variantLabel': value.variantLabel,
    'condition': value.condition,
    'gradeKey': value.gradeKey,
    'mark': GetVaultMarketValueResponseKeysMarkToJSON(value.mark),
    'trades': value.trades,
    'vaultUnits': value.vaultUnits,
    'instantExit': GetVaultMarketValueResponseKeysInstantExitToJSON(value.instantExit),
    'depositable': value.depositable,
  };
}

