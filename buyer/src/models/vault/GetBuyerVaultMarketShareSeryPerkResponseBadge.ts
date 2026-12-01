import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareSeryPerkResponseBadge {
  pin: string;
  alias: string;
  text: string;
}

export function GetBuyerVaultMarketShareSeryPerkResponseBadgeFromJSON(json: any): GetBuyerVaultMarketShareSeryPerkResponseBadge {
  return GetBuyerVaultMarketShareSeryPerkResponseBadgeFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryPerkResponseBadgeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryPerkResponseBadge {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pin': json['pin'],
    'alias': json['alias'],
    'text': json['text'],
  };
}

export function GetBuyerVaultMarketShareSeryPerkResponseBadgeToJSON(value?: GetBuyerVaultMarketShareSeryPerkResponseBadge | null): any {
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

