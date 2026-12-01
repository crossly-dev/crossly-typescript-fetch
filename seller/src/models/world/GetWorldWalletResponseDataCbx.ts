import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldWalletResponseDataCbx {
  available: boolean;
  decimals?: number;
  granted?: string;
  earned?: string;
  connected?: string;
  pendingCents?: number;
}

export function GetWorldWalletResponseDataCbxFromJSON(json: any): GetWorldWalletResponseDataCbx {
  return GetWorldWalletResponseDataCbxFromJSONTyped(json, false);
}

export function GetWorldWalletResponseDataCbxFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWalletResponseDataCbx {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'available': json['available'],
    'decimals': !exists(json, 'decimals') ? undefined : json['decimals'],
    'granted': !exists(json, 'granted') ? undefined : json['granted'],
    'earned': !exists(json, 'earned') ? undefined : json['earned'],
    'connected': !exists(json, 'connected') ? undefined : json['connected'],
    'pendingCents': !exists(json, 'pendingCents') ? undefined : json['pendingCents'],
  };
}

export function GetWorldWalletResponseDataCbxToJSON(value?: GetWorldWalletResponseDataCbx | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'available': value.available,
    'decimals': value.decimals,
    'granted': value.granted,
    'earned': value.earned,
    'connected': value.connected,
    'pendingCents': value.pendingCents,
  };
}

