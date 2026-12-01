import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldConventionExhibitorsItem {
  /**
   * Their public handle. NOT their account id — see `inviteByHandle`.
   */
  handle: string;
  profile?: string | null;
  status: string;
  tableIndex?: number | null;
  paidAt?: Date | null;
  agreedEntryFeeCents?: number | null;
  agreedRevenueShareBps?: number | null;
}

export function ListWorldConventionExhibitorsItemFromJSON(json: any): ListWorldConventionExhibitorsItem {
  return ListWorldConventionExhibitorsItemFromJSONTyped(json, false);
}

export function ListWorldConventionExhibitorsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldConventionExhibitorsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'handle': json['handle'],
    'profile': !exists(json, 'profile') ? undefined : json['profile'],
    'status': json['status'],
    'tableIndex': !exists(json, 'tableIndex') ? undefined : json['tableIndex'],
    'paidAt': !exists(json, 'paidAt') ? undefined : (json['paidAt'] === null ? null : new Date(json['paidAt'])),
    'agreedEntryFeeCents': !exists(json, 'agreedEntryFeeCents') ? undefined : json['agreedEntryFeeCents'],
    'agreedRevenueShareBps': !exists(json, 'agreedRevenueShareBps') ? undefined : json['agreedRevenueShareBps'],
  };
}

export function ListWorldConventionExhibitorsItemToJSON(value?: ListWorldConventionExhibitorsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'handle': value.handle,
    'profile': value.profile,
    'status': value.status,
    'tableIndex': value.tableIndex,
    'paidAt': value.paidAt === undefined ? undefined : (value.paidAt === null ? null : value.paidAt.toISOString()),
    'agreedEntryFeeCents': value.agreedEntryFeeCents,
    'agreedRevenueShareBps': value.agreedRevenueShareBps,
  };
}

