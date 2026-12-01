import { exists, mapValues } from '../../runtime.ts';
export interface UpdateProductionPoRequest {
  supplierName?: string | null;
  supplierContact?: string | null;
  freightMode?: UpdateProductionPoRequestFreightModeEnum;
  status?: UpdateProductionPoRequestStatusEnum;
  actualUnitFobCents?: any | null;
  actualToolingCents?: any | null;
  actualSamplesCents?: any | null;
  actualFreightCents?: any | null;
  actualDutyCents?: any | null;
  actualQcCents?: any | null;
  actualThreeplCents?: any | null;
  sampleRounds?: any | null;
  qcStatus?: UpdateProductionPoRequestQcStatusEnum;
  qcNotes?: string | null;
  trackingCode?: string | null;
  notes?: string | null;
}

export enum UpdateProductionPoRequestFreightModeEnum {
  Sea = 'sea',
  Air = 'air',
  Express = 'express'
}/**
*/
export enum UpdateProductionPoRequestStatusEnum {
  Cancelled = 'cancelled',
  Shipped = 'shipped',
  Received = 'received',
  Quoted = 'quoted',
  Sourcing = 'sourcing',
  Sampling = 'sampling',
  SampleApproved = 'sample_approved',
  InProduction = 'in_production'
}/**
*/
export enum UpdateProductionPoRequestQcStatusEnum {
  Pending = 'pending',
  Failed = 'failed',
  Passed = 'passed'
}

export function UpdateProductionPoRequestFromJSON(json: any): UpdateProductionPoRequest {
  return UpdateProductionPoRequestFromJSONTyped(json, false);
}

export function UpdateProductionPoRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProductionPoRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'supplierName': !exists(json, 'supplierName') ? undefined : json['supplierName'],
    'supplierContact': !exists(json, 'supplierContact') ? undefined : json['supplierContact'],
    'freightMode': !exists(json, 'freightMode') ? undefined : json['freightMode'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'actualUnitFobCents': !exists(json, 'actualUnitFobCents') ? undefined : json['actualUnitFobCents'],
    'actualToolingCents': !exists(json, 'actualToolingCents') ? undefined : json['actualToolingCents'],
    'actualSamplesCents': !exists(json, 'actualSamplesCents') ? undefined : json['actualSamplesCents'],
    'actualFreightCents': !exists(json, 'actualFreightCents') ? undefined : json['actualFreightCents'],
    'actualDutyCents': !exists(json, 'actualDutyCents') ? undefined : json['actualDutyCents'],
    'actualQcCents': !exists(json, 'actualQcCents') ? undefined : json['actualQcCents'],
    'actualThreeplCents': !exists(json, 'actualThreeplCents') ? undefined : json['actualThreeplCents'],
    'sampleRounds': !exists(json, 'sampleRounds') ? undefined : json['sampleRounds'],
    'qcStatus': !exists(json, 'qcStatus') ? undefined : json['qcStatus'],
    'qcNotes': !exists(json, 'qcNotes') ? undefined : json['qcNotes'],
    'trackingCode': !exists(json, 'trackingCode') ? undefined : json['trackingCode'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
  };
}

export function UpdateProductionPoRequestToJSON(value?: UpdateProductionPoRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'supplierName': value.supplierName,
    'supplierContact': value.supplierContact,
    'freightMode': value.freightMode,
    'status': value.status,
    'actualUnitFobCents': value.actualUnitFobCents,
    'actualToolingCents': value.actualToolingCents,
    'actualSamplesCents': value.actualSamplesCents,
    'actualFreightCents': value.actualFreightCents,
    'actualDutyCents': value.actualDutyCents,
    'actualQcCents': value.actualQcCents,
    'actualThreeplCents': value.actualThreeplCents,
    'sampleRounds': value.sampleRounds,
    'qcStatus': value.qcStatus,
    'qcNotes': value.qcNotes,
    'trackingCode': value.trackingCode,
    'notes': value.notes,
  };
}

