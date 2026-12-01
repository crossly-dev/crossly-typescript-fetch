import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialPropertyDeedMaintenanceResponseData {
  requiresAction?: boolean;
  paymentId?: string;
  clientSecret?: string | null;
  paidThrough?: string;
  status?: CreateSpatialPropertyDeedMaintenanceResponseDataStatusEnum;
  paidCents?: number;
}

export enum CreateSpatialPropertyDeedMaintenanceResponseDataStatusEnum {
  Active = 'active',
  Grace = 'grace',
  Delinquent = 'delinquent',
  Foreclosed = 'foreclosed'
}

export function CreateSpatialPropertyDeedMaintenanceResponseDataFromJSON(json: any): CreateSpatialPropertyDeedMaintenanceResponseData {
  return CreateSpatialPropertyDeedMaintenanceResponseDataFromJSONTyped(json, false);
}

export function CreateSpatialPropertyDeedMaintenanceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyDeedMaintenanceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'requiresAction': !exists(json, 'requiresAction') ? undefined : json['requiresAction'],
    'paymentId': !exists(json, 'paymentId') ? undefined : json['paymentId'],
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
    'paidThrough': !exists(json, 'paidThrough') ? undefined : json['paidThrough'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'paidCents': !exists(json, 'paidCents') ? undefined : json['paidCents'],
  };
}

export function CreateSpatialPropertyDeedMaintenanceResponseDataToJSON(value?: CreateSpatialPropertyDeedMaintenanceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'requiresAction': value.requiresAction,
    'paymentId': value.paymentId,
    'clientSecret': value.clientSecret,
    'paidThrough': value.paidThrough,
    'status': value.status,
    'paidCents': value.paidCents,
  };
}

