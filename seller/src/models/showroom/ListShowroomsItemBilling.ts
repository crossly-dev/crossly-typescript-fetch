import { exists, mapValues } from '../../runtime.ts';
export interface ListShowroomsItemBilling {
  status: ListShowroomsItemBillingStatusEnum;
  rail?: ListShowroomsItemBillingRailEnum;
  monthlyCents: number;
  paidThrough?: string | null;
}

export enum ListShowroomsItemBillingStatusEnum {
  Active = 'active',
  Cancelled = 'cancelled',
  Included = 'included',
  PastDue = 'past_due'
}/**
*/
export enum ListShowroomsItemBillingRailEnum {
  Cash = 'cash',
  Cbx = 'cbx'
}

export function ListShowroomsItemBillingFromJSON(json: any): ListShowroomsItemBilling {
  return ListShowroomsItemBillingFromJSONTyped(json, false);
}

export function ListShowroomsItemBillingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListShowroomsItemBilling {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'rail': !exists(json, 'rail') ? undefined : json['rail'],
    'monthlyCents': json['monthlyCents'],
    'paidThrough': !exists(json, 'paidThrough') ? undefined : json['paidThrough'],
  };
}

export function ListShowroomsItemBillingToJSON(value?: ListShowroomsItemBilling | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'rail': value.rail,
    'monthlyCents': value.monthlyCents,
    'paidThrough': value.paidThrough,
  };
}

