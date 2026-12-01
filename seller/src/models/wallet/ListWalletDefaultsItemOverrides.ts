import { exists, mapValues } from '../../runtime.ts';
export interface ListWalletDefaultsItemOverrides {
  refKind: ListWalletDefaultsItemOverridesRefKindEnum;
  refKey: string;
  walletId: string;
  updatedAt: string;
}

export enum ListWalletDefaultsItemOverridesRefKindEnum {
  Game = 'game',
  Collection = 'collection'
}

export function ListWalletDefaultsItemOverridesFromJSON(json: any): ListWalletDefaultsItemOverrides {
  return ListWalletDefaultsItemOverridesFromJSONTyped(json, false);
}

export function ListWalletDefaultsItemOverridesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWalletDefaultsItemOverrides {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'refKind': json['refKind'],
    'refKey': json['refKey'],
    'walletId': json['walletId'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListWalletDefaultsItemOverridesToJSON(value?: ListWalletDefaultsItemOverrides | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'refKind': value.refKind,
    'refKey': value.refKey,
    'walletId': value.walletId,
    'updatedAt': value.updatedAt,
  };
}

