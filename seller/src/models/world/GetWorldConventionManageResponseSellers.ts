import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldConventionManageResponseSellers {
  exhibitorId: string;
  userId: string;
  name: string;
  status: GetWorldConventionManageResponseSellersStatusEnum;
  tierId?: string | null;
  boothKey?: string | null;
  feeCents: number;
  paidCents: number;
  paid: boolean;
  paymentRail?: string | null;
  checkedInAt?: string | null;
  listingIds: Array<string>;
  note?: string | null;
  appliedAt: string;
}

export enum GetWorldConventionManageResponseSellersStatusEnum {
  Accepted = 'accepted',
  Declined = 'declined',
  Applied = 'applied',
  Withdrawn = 'withdrawn',
  Invited = 'invited'
}

export function GetWorldConventionManageResponseSellersFromJSON(json: any): GetWorldConventionManageResponseSellers {
  return GetWorldConventionManageResponseSellersFromJSONTyped(json, false);
}

export function GetWorldConventionManageResponseSellersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionManageResponseSellers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'exhibitorId': json['exhibitorId'],
    'userId': json['userId'],
    'name': json['name'],
    'status': json['status'],
    'tierId': !exists(json, 'tierId') ? undefined : json['tierId'],
    'boothKey': !exists(json, 'boothKey') ? undefined : json['boothKey'],
    'feeCents': json['feeCents'],
    'paidCents': json['paidCents'],
    'paid': json['paid'],
    'paymentRail': !exists(json, 'paymentRail') ? undefined : json['paymentRail'],
    'checkedInAt': !exists(json, 'checkedInAt') ? undefined : json['checkedInAt'],
    'listingIds': json['listingIds'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'appliedAt': json['appliedAt'],
  };
}

export function GetWorldConventionManageResponseSellersToJSON(value?: GetWorldConventionManageResponseSellers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'exhibitorId': value.exhibitorId,
    'userId': value.userId,
    'name': value.name,
    'status': value.status,
    'tierId': value.tierId,
    'boothKey': value.boothKey,
    'feeCents': value.feeCents,
    'paidCents': value.paidCents,
    'paid': value.paid,
    'paymentRail': value.paymentRail,
    'checkedInAt': value.checkedInAt,
    'listingIds': value.listingIds,
    'note': value.note,
    'appliedAt': value.appliedAt,
  };
}

