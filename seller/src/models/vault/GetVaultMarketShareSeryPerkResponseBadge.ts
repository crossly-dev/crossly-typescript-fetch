import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketShareSeryPerkResponseBadge {
  pin: string;
  alias: string;
  text: string;
}

export function GetVaultMarketShareSeryPerkResponseBadgeFromJSON(json: any): GetVaultMarketShareSeryPerkResponseBadge {
  return GetVaultMarketShareSeryPerkResponseBadgeFromJSONTyped(json, false);
}

export function GetVaultMarketShareSeryPerkResponseBadgeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryPerkResponseBadge {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pin': json['pin'],
    'alias': json['alias'],
    'text': json['text'],
  };
}

export function GetVaultMarketShareSeryPerkResponseBadgeToJSON(value?: GetVaultMarketShareSeryPerkResponseBadge | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pin': value.pin,
    'alias': value.alias,
    'text': value.text,
  };
}

