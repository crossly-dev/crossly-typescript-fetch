import { exists, mapValues } from '../../runtime.ts';
export interface GetWholesaleOverviewResponseDataKpis {
  wholesaleRevenue30dCents: number;
  openOrders: number;
  outstandingInvoices: number;
  outstandingCents: number;
  overdueInvoices: number;
  activeBuyers: number;
  buyersOnTerms: number;
  pendingRequests: number;
}

export function GetWholesaleOverviewResponseDataKpisFromJSON(json: any): GetWholesaleOverviewResponseDataKpis {
  return GetWholesaleOverviewResponseDataKpisFromJSONTyped(json, false);
}

export function GetWholesaleOverviewResponseDataKpisFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleOverviewResponseDataKpis {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'wholesaleRevenue30dCents': json['wholesaleRevenue30dCents'],
    'openOrders': json['openOrders'],
    'outstandingInvoices': json['outstandingInvoices'],
    'outstandingCents': json['outstandingCents'],
    'overdueInvoices': json['overdueInvoices'],
    'activeBuyers': json['activeBuyers'],
    'buyersOnTerms': json['buyersOnTerms'],
    'pendingRequests': json['pendingRequests'],
  };
}

export function GetWholesaleOverviewResponseDataKpisToJSON(value?: GetWholesaleOverviewResponseDataKpis | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'wholesaleRevenue30dCents': value.wholesaleRevenue30dCents,
    'openOrders': value.openOrders,
    'outstandingInvoices': value.outstandingInvoices,
    'outstandingCents': value.outstandingCents,
    'overdueInvoices': value.overdueInvoices,
    'activeBuyers': value.activeBuyers,
    'buyersOnTerms': value.buyersOnTerms,
    'pendingRequests': value.pendingRequests,
  };
}

