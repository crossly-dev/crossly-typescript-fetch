import { exists, mapValues } from '../../runtime.ts';
/**
 * The list filters, applied exactly as the list applies them, for every format and for summary reports.
 */
export interface CreateActionLogExportRequestFilters {
  /**
   * A canonical action key (`listing.delist`, see the public action catalog) or a legacy action word.
   */
  action?: string;
  /**
   * Only what one team member did.
   */
  actorUserId?: string;
  status?: CreateActionLogExportRequestFiltersStatusEnum;
  /**
   * With targetId: events about that object (any of their targets).
   */
  targetType?: string;
  targetId?: string;
  /**
   * A seller area: every action of that area (the grouped filter of the dashboard).
   */
  area?: CreateActionLogExportRequestFiltersAreaEnum;
  /**
   * Platform id (`ebay`, `poshmark`, ...).
   */
  platform?: string;
  category?: string;
  source?: string;
  /**
   * A search in the activity query language (`action:listing.* -outcome:failure "free text"`), ANDed with the other filters. POST /api/v1/action-log/search/translate turns a question in words into one.
   */
  q?: string;
  /**
   * Inclusive lower bound on when the action happened.
   */
  since?: Date;
  /**
   * Exclusive upper bound.
   */
  until?: Date;
}

export enum CreateActionLogExportRequestFiltersStatusEnum {
  Success = 'success',
  Failure = 'failure'
}/**
*/
export enum CreateActionLogExportRequestFiltersAreaEnum {
  Listings = 'listings',
  Inventory = 'inventory',
  Orders = 'orders',
  Shipping = 'shipping',
  Messages = 'messages',
  Automations = 'automations',
  Connections = 'connections',
  Settings = 'settings',
  Billing = 'billing',
  Account = 'account',
  Emails = 'emails'
}

export function CreateActionLogExportRequestFiltersFromJSON(json: any): CreateActionLogExportRequestFilters {
  return CreateActionLogExportRequestFiltersFromJSONTyped(json, false);
}

export function CreateActionLogExportRequestFiltersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateActionLogExportRequestFilters {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'action': !exists(json, 'action') ? undefined : json['action'],
    'actorUserId': !exists(json, 'actorUserId') ? undefined : json['actorUserId'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'targetType': !exists(json, 'targetType') ? undefined : json['targetType'],
    'targetId': !exists(json, 'targetId') ? undefined : json['targetId'],
    'area': !exists(json, 'area') ? undefined : json['area'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'q': !exists(json, 'q') ? undefined : json['q'],
    'since': !exists(json, 'since') ? undefined : (new Date(json['since'])),
    'until': !exists(json, 'until') ? undefined : (new Date(json['until'])),
  };
}

export function CreateActionLogExportRequestFiltersToJSON(value?: CreateActionLogExportRequestFilters | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'action': value.action,
    'actorUserId': value.actorUserId,
    'status': value.status,
    'targetType': value.targetType,
    'targetId': value.targetId,
    'area': value.area,
    'platform': value.platform,
    'category': value.category,
    'source': value.source,
    'q': value.q,
    'since': value.since === undefined ? undefined : (value.since.toISOString()),
    'until': value.until === undefined ? undefined : (value.until.toISOString()),
  };
}

