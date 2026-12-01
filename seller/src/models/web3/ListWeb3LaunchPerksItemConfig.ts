import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3LaunchPerksItemConfig {
  type: string;
  percentOffBps?: number;
  /**
   * Empty = every one of the creator's stores.
   */
  storefrontIds?: Array<string>;
  hours?: number;
  cosmeticId?: string;
  storefrontId?: string;
  tierId?: string;
  minutes?: number;
  eventId?: string;
}

export function ListWeb3LaunchPerksItemConfigFromJSON(json: any): ListWeb3LaunchPerksItemConfig {
  return ListWeb3LaunchPerksItemConfigFromJSONTyped(json, false);
}

export function ListWeb3LaunchPerksItemConfigFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3LaunchPerksItemConfig {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'percentOffBps': !exists(json, 'percentOffBps') ? undefined : json['percentOffBps'],
    'storefrontIds': !exists(json, 'storefrontIds') ? undefined : json['storefrontIds'],
    'hours': !exists(json, 'hours') ? undefined : json['hours'],
    'cosmeticId': !exists(json, 'cosmeticId') ? undefined : json['cosmeticId'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'tierId': !exists(json, 'tierId') ? undefined : json['tierId'],
    'minutes': !exists(json, 'minutes') ? undefined : json['minutes'],
    'eventId': !exists(json, 'eventId') ? undefined : json['eventId'],
  };
}

export function ListWeb3LaunchPerksItemConfigToJSON(value?: ListWeb3LaunchPerksItemConfig | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'type': value.type,
    'percentOffBps': value.percentOffBps,
    'storefrontIds': value.storefrontIds,
    'hours': value.hours,
    'cosmeticId': value.cosmeticId,
    'storefrontId': value.storefrontId,
    'tierId': value.tierId,
    'minutes': value.minutes,
    'eventId': value.eventId,
  };
}

