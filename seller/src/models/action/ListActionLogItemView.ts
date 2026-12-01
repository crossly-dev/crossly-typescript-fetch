import { exists, mapValues } from '../../runtime.ts';
import {
  ListActionLogItemViewBy,
  ListActionLogItemViewByFromJSON,
  ListActionLogItemViewByFromJSONTyped,
  ListActionLogItemViewByToJSON,
} from './ListActionLogItemViewBy.ts';
import {
  ListActionLogItemViewChildren,
  ListActionLogItemViewChildrenFromJSON,
  ListActionLogItemViewChildrenFromJSONTyped,
  ListActionLogItemViewChildrenToJSON,
} from './ListActionLogItemViewChildren.ts';
import {
  ListActionLogItemViewFailure,
  ListActionLogItemViewFailureFromJSON,
  ListActionLogItemViewFailureFromJSONTyped,
  ListActionLogItemViewFailureToJSON,
} from './ListActionLogItemViewFailure.ts';
import {
  ListActionLogItemViewFields,
  ListActionLogItemViewFieldsFromJSON,
  ListActionLogItemViewFieldsFromJSONTyped,
  ListActionLogItemViewFieldsToJSON,
} from './ListActionLogItemViewFields.ts';
import {
  ListActionLogItemViewPlatform,
  ListActionLogItemViewPlatformFromJSON,
  ListActionLogItemViewPlatformFromJSONTyped,
  ListActionLogItemViewPlatformToJSON,
} from './ListActionLogItemViewPlatform.ts';
import {
  ListActionLogItemViewSteps,
  ListActionLogItemViewStepsFromJSON,
  ListActionLogItemViewStepsFromJSONTyped,
  ListActionLogItemViewStepsToJSON,
} from './ListActionLogItemViewSteps.ts';
import {
  ListActionLogItemViewSubjectLink,
  ListActionLogItemViewSubjectLinkFromJSON,
  ListActionLogItemViewSubjectLinkFromJSONTyped,
  ListActionLogItemViewSubjectLinkToJSON,
} from './ListActionLogItemViewSubjectLink.ts';
import {
  ListActionLogItemViewTechnical,
  ListActionLogItemViewTechnicalFromJSON,
  ListActionLogItemViewTechnicalFromJSONTyped,
  ListActionLogItemViewTechnicalToJSON,
} from './ListActionLogItemViewTechnical.ts';

/**
 * The rendered event: what every client shows.
 */
export interface ListActionLogItemView {
  /**
   * Canonical registry key (`listing.delist`), or `unknown.<category>.<action>` for an unregistered action.
   */
  key: string;
  area: ListActionLogItemViewAreaEnum;
  areaLabel: string;
  /**
   * Status-aware, without the item ("Delisted from Mercari", "Couldn't list on eBay").
   */
  title: string;
  /**
   * The item title, when the event has one.
   */
  subtitle?: string | null;
  thumbUrl?: string | null;
  subjectLink?: ListActionLogItemViewSubjectLink | null;
  /**
   * One full sentence with the item ("Delisted Nike Air Max 90 from Mercari because it sold on eBay").
   */
  sentence: string;
  status: ListActionLogItemViewStatusEnum;
  statusLabel: ListActionLogItemViewStatusLabelEnum;
  tone: ListActionLogItemViewToneEnum;
  /**
   * Watchtower/lucide-style icon name (`[a-z0-9-]`, ≤ 32).
   */
  icon: string;
  platform?: ListActionLogItemViewPlatform | null;
  by: ListActionLogItemViewBy;
  /**
   * ISO time the action happened (clients format it in the viewer's zone).
   */
  at: string;
  fields: Array<ListActionLogItemViewFields>;
  failure?: ListActionLogItemViewFailure | null;
  steps?: Array<ListActionLogItemViewSteps> | null;
  children?: ListActionLogItemViewChildren | null;
  /**
   * Muted notes under the details ("Some details for this action weren't kept.").
   */
  notes?: Array<string> | null;
  /**
   * Behind "Technical details (for support)": ids, codes, hosts, latency.
   */
  technical: Array<ListActionLogItemViewTechnical>;
  /**
   * Support-only event (D9): clients hide it; the viewer session pre-filter keeps it out of seller reads.
   */
  internal: boolean;
}

export enum ListActionLogItemViewAreaEnum {
  Settings = 'settings',
  Listings = 'listings',
  Automations = 'automations',
  Billing = 'billing',
  Business = 'business',
  Internal = 'internal',
  Inventory = 'inventory',
  Orders = 'orders',
  Shipping = 'shipping',
  Messages = 'messages',
  Connections = 'connections',
  Account = 'account',
  Emails = 'emails',
  Shopping = 'shopping',
  Trading = 'trading',
  Worlds = 'worlds',
  Wallet = 'wallet'
}/**
*/
export enum ListActionLogItemViewStatusEnum {
  Partial = 'partial',
  Pending = 'pending',
  Success = 'success',
  Failure = 'failure',
  Skipped = 'skipped'
}/**
*/
export enum ListActionLogItemViewStatusLabelEnum {
  Done = 'Done',
  Running = 'Running',
  PartlyDone = 'Partly done',
  Failed = 'Failed',
  Skipped = 'Skipped'
}/**
*/
export enum ListActionLogItemViewToneEnum {
  Success = 'success',
  Neutral = 'neutral',
  Info = 'info',
  Warning = 'warning',
  Danger = 'danger'
}

export function ListActionLogItemViewFromJSON(json: any): ListActionLogItemView {
  return ListActionLogItemViewFromJSONTyped(json, false);
}

export function ListActionLogItemViewFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemView {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'area': json['area'],
    'areaLabel': json['areaLabel'],
    'title': json['title'],
    'subtitle': !exists(json, 'subtitle') ? undefined : json['subtitle'],
    'thumbUrl': !exists(json, 'thumbUrl') ? undefined : json['thumbUrl'],
    'subjectLink': !exists(json, 'subjectLink') ? undefined : ListActionLogItemViewSubjectLinkFromJSON(json['subjectLink']),
    'sentence': json['sentence'],
    'status': json['status'],
    'statusLabel': json['statusLabel'],
    'tone': json['tone'],
    'icon': json['icon'],
    'platform': !exists(json, 'platform') ? undefined : ListActionLogItemViewPlatformFromJSON(json['platform']),
    'by': ListActionLogItemViewByFromJSON(json['by']),
    'at': json['at'],
    'fields': ((json['fields'] as Array<any>).map(ListActionLogItemViewFieldsFromJSON)),
    'failure': !exists(json, 'failure') ? undefined : ListActionLogItemViewFailureFromJSON(json['failure']),
    'steps': !exists(json, 'steps') ? undefined : (json['steps'] === null ? null : (json['steps'] as Array<any>).map(ListActionLogItemViewStepsFromJSON)),
    'children': !exists(json, 'children') ? undefined : ListActionLogItemViewChildrenFromJSON(json['children']),
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'technical': ((json['technical'] as Array<any>).map(ListActionLogItemViewTechnicalFromJSON)),
    'internal': json['internal'],
  };
}

export function ListActionLogItemViewToJSON(value?: ListActionLogItemView | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'area': value.area,
    'areaLabel': value.areaLabel,
    'title': value.title,
    'subtitle': value.subtitle,
    'thumbUrl': value.thumbUrl,
    'subjectLink': ListActionLogItemViewSubjectLinkToJSON(value.subjectLink),
    'sentence': value.sentence,
    'status': value.status,
    'statusLabel': value.statusLabel,
    'tone': value.tone,
    'icon': value.icon,
    'platform': ListActionLogItemViewPlatformToJSON(value.platform),
    'by': ListActionLogItemViewByToJSON(value.by),
    'at': value.at,
    'fields': ((value.fields as Array<any>).map(ListActionLogItemViewFieldsToJSON)),
    'failure': ListActionLogItemViewFailureToJSON(value.failure),
    'steps': value.steps === undefined ? undefined : (value.steps === null ? null : (value.steps as Array<any>).map(ListActionLogItemViewStepsToJSON)),
    'children': ListActionLogItemViewChildrenToJSON(value.children),
    'notes': value.notes,
    'technical': ((value.technical as Array<any>).map(ListActionLogItemViewTechnicalToJSON)),
    'internal': value.internal,
  };
}

