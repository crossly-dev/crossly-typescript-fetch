import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialPropertyResponseDataDeedsLease,
  GetSpatialPropertyResponseDataDeedsLeaseFromJSON,
  GetSpatialPropertyResponseDataDeedsLeaseFromJSONTyped,
  GetSpatialPropertyResponseDataDeedsLeaseToJSON,
} from './GetSpatialPropertyResponseDataDeedsLease.ts';
import {
  GetSpatialPropertyResponseDataDeedsListing,
  GetSpatialPropertyResponseDataDeedsListingFromJSON,
  GetSpatialPropertyResponseDataDeedsListingFromJSONTyped,
  GetSpatialPropertyResponseDataDeedsListingToJSON,
} from './GetSpatialPropertyResponseDataDeedsListing.ts';

export interface GetSpatialPropertyResponseDataDeeds {
  id: string;
  plotId: string;
  address: string;
  label: string;
  priceCents: number;
  maintenanceWeeklyCents: number;
  paidThrough: string;
  status: GetSpatialPropertyResponseDataDeedsStatusEnum;
  occupied: boolean;
  lease?: GetSpatialPropertyResponseDataDeedsLease | null;
  listing?: GetSpatialPropertyResponseDataDeedsListing | null;
}

export enum GetSpatialPropertyResponseDataDeedsStatusEnum {
  Active = 'active',
  Grace = 'grace',
  Delinquent = 'delinquent',
  Foreclosed = 'foreclosed'
}

export function GetSpatialPropertyResponseDataDeedsFromJSON(json: any): GetSpatialPropertyResponseDataDeeds {
  return GetSpatialPropertyResponseDataDeedsFromJSONTyped(json, false);
}

export function GetSpatialPropertyResponseDataDeedsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPropertyResponseDataDeeds {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'plotId': json['plotId'],
    'address': json['address'],
    'label': json['label'],
    'priceCents': json['priceCents'],
    'maintenanceWeeklyCents': json['maintenanceWeeklyCents'],
    'paidThrough': json['paidThrough'],
    'status': json['status'],
    'occupied': json['occupied'],
    'lease': !exists(json, 'lease') ? undefined : GetSpatialPropertyResponseDataDeedsLeaseFromJSON(json['lease']),
    'listing': !exists(json, 'listing') ? undefined : GetSpatialPropertyResponseDataDeedsListingFromJSON(json['listing']),
  };
}

export function GetSpatialPropertyResponseDataDeedsToJSON(value?: GetSpatialPropertyResponseDataDeeds | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'plotId': value.plotId,
    'address': value.address,
    'label': value.label,
    'priceCents': value.priceCents,
    'maintenanceWeeklyCents': value.maintenanceWeeklyCents,
    'paidThrough': value.paidThrough,
    'status': value.status,
    'occupied': value.occupied,
    'lease': GetSpatialPropertyResponseDataDeedsLeaseToJSON(value.lease),
    'listing': GetSpatialPropertyResponseDataDeedsListingToJSON(value.listing),
  };
}

