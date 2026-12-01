import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3LaunchPerksItemConfig,
  ListWeb3LaunchPerksItemConfigFromJSON,
  ListWeb3LaunchPerksItemConfigFromJSONTyped,
  ListWeb3LaunchPerksItemConfigToJSON,
} from './ListWeb3LaunchPerksItemConfig.ts';

export interface ListWeb3LaunchPerksItem {
  id: string;
  creatorUserId: string;
  launchId?: string | null;
  chain: string;
  contract?: string | null;
  type: ListWeb3LaunchPerksItemTypeEnum;
  config: ListWeb3LaunchPerksItemConfig;
  active: boolean;
}

export enum ListWeb3LaunchPerksItemTypeEnum {
  WorldItem = 'world_item',
  LoyaltyTier = 'loyalty_tier',
  EarlyAccessDrops = 'early_access_drops',
  LiveEarlyEntry = 'live_early_entry',
  EventTicket = 'event_ticket',
  CreatorShopPercentOff = 'creator_shop_percent_off'
}

export function ListWeb3LaunchPerksItemFromJSON(json: any): ListWeb3LaunchPerksItem {
  return ListWeb3LaunchPerksItemFromJSONTyped(json, false);
}

export function ListWeb3LaunchPerksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3LaunchPerksItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'creatorUserId': json['creatorUserId'],
    'launchId': !exists(json, 'launchId') ? undefined : json['launchId'],
    'chain': json['chain'],
    'contract': !exists(json, 'contract') ? undefined : json['contract'],
    'type': json['type'],
    'config': ListWeb3LaunchPerksItemConfigFromJSON(json['config']),
    'active': json['active'],
  };
}

export function ListWeb3LaunchPerksItemToJSON(value?: ListWeb3LaunchPerksItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'creatorUserId': value.creatorUserId,
    'launchId': value.launchId,
    'chain': value.chain,
    'contract': value.contract,
    'type': value.type,
    'config': ListWeb3LaunchPerksItemConfigToJSON(value.config),
    'active': value.active,
  };
}

