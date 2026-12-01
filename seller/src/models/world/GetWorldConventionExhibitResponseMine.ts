import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldConventionExhibitResponseMine {
  exhibitorId: string;
  status: string;
  tierId?: string | null;
  boothKey?: string | null;
  feeCents: number;
  paid: boolean;
  paidCents: number;
  paymentRail?: string | null;
  checkedInAt?: string | null;
  listingIds: Array<string>;
  capacity: number;
}

export function GetWorldConventionExhibitResponseMineFromJSON(json: any): GetWorldConventionExhibitResponseMine {
  return GetWorldConventionExhibitResponseMineFromJSONTyped(json, false);
}

export function GetWorldConventionExhibitResponseMineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionExhibitResponseMine {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'exhibitorId': json['exhibitorId'],
    'status': json['status'],
    'tierId': !exists(json, 'tierId') ? undefined : json['tierId'],
    'boothKey': !exists(json, 'boothKey') ? undefined : json['boothKey'],
    'feeCents': json['feeCents'],
    'paid': json['paid'],
    'paidCents': json['paidCents'],
    'paymentRail': !exists(json, 'paymentRail') ? undefined : json['paymentRail'],
    'checkedInAt': !exists(json, 'checkedInAt') ? undefined : json['checkedInAt'],
    'listingIds': json['listingIds'],
    'capacity': json['capacity'],
  };
}

export function GetWorldConventionExhibitResponseMineToJSON(value?: GetWorldConventionExhibitResponseMine | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'exhibitorId': value.exhibitorId,
    'status': value.status,
    'tierId': value.tierId,
    'boothKey': value.boothKey,
    'feeCents': value.feeCents,
    'paid': value.paid,
    'paidCents': value.paidCents,
    'paymentRail': value.paymentRail,
    'checkedInAt': value.checkedInAt,
    'listingIds': value.listingIds,
    'capacity': value.capacity,
  };
}

