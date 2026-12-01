import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionIvResponse {
  underlying: string;
  listed: boolean;
  iv?: any | null;
  label: string;
  quality: string;
  derived: boolean;
  expiry?: string;
  refVol?: number;
}

export function GetVaultMarketOptionIvResponseFromJSON(json: any): GetVaultMarketOptionIvResponse {
  return GetVaultMarketOptionIvResponseFromJSONTyped(json, false);
}

export function GetVaultMarketOptionIvResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionIvResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'underlying': json['underlying'],
    'listed': json['listed'],
    'iv': !exists(json, 'iv') ? undefined : json['iv'],
    'label': json['label'],
    'quality': json['quality'],
    'derived': json['derived'],
    'expiry': !exists(json, 'expiry') ? undefined : json['expiry'],
    'refVol': !exists(json, 'refVol') ? undefined : json['refVol'],
  };
}

export function GetVaultMarketOptionIvResponseToJSON(value?: GetVaultMarketOptionIvResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'underlying': value.underlying,
    'listed': value.listed,
    'iv': value.iv,
    'label': value.label,
    'quality': value.quality,
    'derived': value.derived,
    'expiry': value.expiry,
    'refVol': value.refVol,
  };
}

