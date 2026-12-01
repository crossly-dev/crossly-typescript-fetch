import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerSellerLoyaltyResponseDataMemberPerks {
  perkId: string;
  type: string;
  label: string;
  help: string;
  status: string;
  note?: string | null;
  grantedAt: string;
  perk: { [key: string]: any; };
}

export function GetBuyerSellerLoyaltyResponseDataMemberPerksFromJSON(json: any): GetBuyerSellerLoyaltyResponseDataMemberPerks {
  return GetBuyerSellerLoyaltyResponseDataMemberPerksFromJSONTyped(json, false);
}

export function GetBuyerSellerLoyaltyResponseDataMemberPerksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerSellerLoyaltyResponseDataMemberPerks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'perkId': json['perkId'],
    'type': json['type'],
    'label': json['label'],
    'help': json['help'],
    'status': json['status'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'grantedAt': json['grantedAt'],
    'perk': json['perk'],
  };
}

export function GetBuyerSellerLoyaltyResponseDataMemberPerksToJSON(value?: GetBuyerSellerLoyaltyResponseDataMemberPerks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'perkId': value.perkId,
    'type': value.type,
    'label': value.label,
    'help': value.help,
    'status': value.status,
    'note': value.note,
    'grantedAt': value.grantedAt,
    'perk': value.perk,
  };
}

