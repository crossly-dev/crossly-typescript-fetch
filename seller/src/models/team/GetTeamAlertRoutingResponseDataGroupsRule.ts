import { exists, mapValues } from '../../runtime.ts';
export interface GetTeamAlertRoutingResponseDataGroupsRule {
  group: GetTeamAlertRoutingResponseDataGroupsRuleGroupEnum;
  /**
   * The teammates (their user ids) who get this group's alerts in this store.
   */
  memberUserIds: Array<string>;
  /**
   * Whether the owner still gets them too.
   */
  includeOwner: boolean;
  channels: { [key: string]: any; };
  /**
   * Null = no row: the default (the owner only).
   */
  updatedAt?: string | null;
}

export enum GetTeamAlertRoutingResponseDataGroupsRuleGroupEnum {
  Sales = 'sales',
  Listings = 'listings',
  Accounts = 'accounts',
  Automations = 'automations',
  Billing = 'billing',
  Vault = 'vault',
  Business = 'business',
  Rentals = 'rentals',
  Tax = 'tax',
  Growth = 'growth'
}

export function GetTeamAlertRoutingResponseDataGroupsRuleFromJSON(json: any): GetTeamAlertRoutingResponseDataGroupsRule {
  return GetTeamAlertRoutingResponseDataGroupsRuleFromJSONTyped(json, false);
}

export function GetTeamAlertRoutingResponseDataGroupsRuleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamAlertRoutingResponseDataGroupsRule {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'group': json['group'],
    'memberUserIds': json['memberUserIds'],
    'includeOwner': json['includeOwner'],
    'channels': json['channels'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
  };
}

export function GetTeamAlertRoutingResponseDataGroupsRuleToJSON(value?: GetTeamAlertRoutingResponseDataGroupsRule | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'group': value.group,
    'memberUserIds': value.memberUserIds,
    'includeOwner': value.includeOwner,
    'channels': value.channels,
    'updatedAt': value.updatedAt,
  };
}

