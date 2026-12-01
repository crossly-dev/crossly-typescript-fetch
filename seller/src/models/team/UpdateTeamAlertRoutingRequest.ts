import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateTeamAlertRoutingRequestChannels,
  UpdateTeamAlertRoutingRequestChannelsFromJSON,
  UpdateTeamAlertRoutingRequestChannelsFromJSONTyped,
  UpdateTeamAlertRoutingRequestChannelsToJSON,
} from './UpdateTeamAlertRoutingRequestChannels.ts';

export interface UpdateTeamAlertRoutingRequest {
  /**
   * The alert group (sales, listings, accounts, automations, vault, business, rentals, growth).
   */
  group: string;
  /**
   * The teammates (user ids) who get this group's alerts in the store; [] = nobody but the owner.
   */
  memberUserIds: Array<string>;
  /**
   * The store; absent = the store this request works in (X-Storefront-Id), else the default store.
   */
  storefrontId?: string;
  /**
   * Whether the owner still gets them too (default true).
   */
  includeOwner?: boolean;
  channels?: UpdateTeamAlertRoutingRequestChannels;
}

export function UpdateTeamAlertRoutingRequestFromJSON(json: any): UpdateTeamAlertRoutingRequest {
  return UpdateTeamAlertRoutingRequestFromJSONTyped(json, false);
}

export function UpdateTeamAlertRoutingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateTeamAlertRoutingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'group': json['group'],
    'memberUserIds': json['memberUserIds'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'includeOwner': !exists(json, 'includeOwner') ? undefined : json['includeOwner'],
    'channels': !exists(json, 'channels') ? undefined : UpdateTeamAlertRoutingRequestChannelsFromJSON(json['channels']),
  };
}

export function UpdateTeamAlertRoutingRequestToJSON(value?: UpdateTeamAlertRoutingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'group': value.group,
    'memberUserIds': value.memberUserIds,
    'storefrontId': value.storefrontId,
    'includeOwner': value.includeOwner,
    'channels': UpdateTeamAlertRoutingRequestChannelsToJSON(value.channels),
  };
}

