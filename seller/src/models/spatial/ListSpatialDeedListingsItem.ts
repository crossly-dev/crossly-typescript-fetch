import { exists, mapValues } from '../../runtime.ts';
export interface ListSpatialDeedListingsItem {
  id: string;
  priceCents: number;
  feeCents: number;
  address: string;
  label: string;
  maintenanceWeeklyCents: number;
  paidThrough: string;
  status: ListSpatialDeedListingsItemStatusEnum;
  occupied: boolean;
  sellerUserId: string;
}

export enum ListSpatialDeedListingsItemStatusEnum {
  Active = 'active',
  Grace = 'grace',
  Delinquent = 'delinquent',
  Foreclosed = 'foreclosed'
}

export function ListSpatialDeedListingsItemFromJSON(json: any): ListSpatialDeedListingsItem {
  return ListSpatialDeedListingsItemFromJSONTyped(json, false);
}

export function ListSpatialDeedListingsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialDeedListingsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'priceCents': json['priceCents'],
    'feeCents': json['feeCents'],
    'address': json['address'],
    'label': json['label'],
    'maintenanceWeeklyCents': json['maintenanceWeeklyCents'],
    'paidThrough': json['paidThrough'],
    'status': json['status'],
    'occupied': json['occupied'],
    'sellerUserId': json['sellerUserId'],
  };
}

export function ListSpatialDeedListingsItemToJSON(value?: ListSpatialDeedListingsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'priceCents': value.priceCents,
    'feeCents': value.feeCents,
    'address': value.address,
    'label': value.label,
    'maintenanceWeeklyCents': value.maintenanceWeeklyCents,
    'paidThrough': value.paidThrough,
    'status': value.status,
    'occupied': value.occupied,
    'sellerUserId': value.sellerUserId,
  };
}

