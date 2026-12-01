import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3DropsItem {
  id: string;
  chain: string;
  contract?: string | null;
  name: string;
  description?: string | null;
  imageUrl?: string | null;
  mintUrl: string;
  priceWei?: string | null;
  supply?: number | null;
  startsAt: string;
  endsAt?: string | null;
  active: boolean;
  reminders: number;
  remindMe?: boolean | null;
}

export function ListWeb3DropsItemFromJSON(json: any): ListWeb3DropsItem {
  return ListWeb3DropsItemFromJSONTyped(json, false);
}

export function ListWeb3DropsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3DropsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'chain': json['chain'],
    'contract': !exists(json, 'contract') ? undefined : json['contract'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'mintUrl': json['mintUrl'],
    'priceWei': !exists(json, 'priceWei') ? undefined : json['priceWei'],
    'supply': !exists(json, 'supply') ? undefined : json['supply'],
    'startsAt': json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'active': json['active'],
    'reminders': json['reminders'],
    'remindMe': !exists(json, 'remindMe') ? undefined : json['remindMe'],
  };
}

export function ListWeb3DropsItemToJSON(value?: ListWeb3DropsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'chain': value.chain,
    'contract': value.contract,
    'name': value.name,
    'description': value.description,
    'imageUrl': value.imageUrl,
    'mintUrl': value.mintUrl,
    'priceWei': value.priceWei,
    'supply': value.supply,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'active': value.active,
    'reminders': value.reminders,
    'remindMe': value.remindMe,
  };
}

